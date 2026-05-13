import { useEffect, useState } from 'react';
import { Save, Printer, Calculator } from 'lucide-react';

import { printAssessmentForm, printAssessmentNotice } from '../utils/printFunctions';

import { PropertyInformation } from './assessment-tabs/PropertyInformation';
import { LocationBoundaries } from './assessment-tabs/LocationBoundaries';
import { LandAppraisal } from './assessment-tabs/LandAppraisal';
import { PlantsTreesAppraisal } from './assessment-tabs/PlantsTreesAppraisal';
import { AssessmentSummary } from './assessment-tabs/AssessmentSummary';
import { createAssessmentDraft, fetchAssessmentById, updateAssessment } from '../api/assessmentsApi';

export function NewAssessment() {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    // Used by AssessmentDetailModal to enable actions only on specific steps.
    (window as any).__activeTab = activeTab;
  }, [activeTab]);


  // Edit flow: set by AssessmentDetailModal via window.__editTdId
  const [currentTdId, setCurrentTdId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    // Property Information
    arpNo: '',
    pin: '',
    octTctNo: '',
    lotNo: '',
    ownerName: '',
    ownerAddress: '',
    adminName: '',
    adminAddress: '',

    // Location
    municipality: 'Magarao',
    province: '',
    barangay: '',
    street: '',
    northBoundary: '',
    eastBoundary: '',
    southBoundary: '',
    westBoundary: '',

    // Land Appraisal
    landEntries: [
      { classification: '', subclass: '', area: 0, actualUse: '', unitValue: 0, marketValue: 0 }
    ],

    // Plants & Trees
    plantEntries: [
      {
        productClass: '',
        areaPlanted: 0,
        totalNumber: 0,
        nonFruitBearing: 0,
        fruitBearing: 0,
        age: '',
        unitPrice: 0,
        marketValue: 0
      }
    ],

    // Assessment
    totalMarketValue: 0,
    assessmentLevel: 0.20,
    assessedValue: 0,

    // Computed taxes
    basicTax: 0,
    sef: 0,
    totalTax: 0,

    status: 'Draft'
  });

  const tabs = [
    { id: 0, label: 'Property Information', component: PropertyInformation },
    { id: 1, label: 'Location & Boundaries', component: LocationBoundaries },
    { id: 2, label: 'Land Appraisal', component: LandAppraisal },
    { id: 3, label: 'Plants & Trees', component: PlantsTreesAppraisal },
    { id: 4, label: 'Summary & Assessment', component: AssessmentSummary }
  ];

  const ActiveTabComponent = tabs[activeTab].component;

  const buildPayload = (override?: Partial<typeof formData>) => {
    const data = { ...formData, ...(override || {}) };

    const landTotal = (data.landEntries || []).reduce((sum, entry: any) => sum + (entry.marketValue || 0), 0);
    const plantTotal = (data.plantEntries || []).reduce((sum, entry: any) => sum + (entry.marketValue || 0), 0);
    const totalMV = landTotal + plantTotal;
    const assessedVal = totalMV * (data.assessmentLevel || 0);

    const basicTax = assessedVal * 0.01;
    const sef = basicTax * 0.01;
    const totalTax = basicTax + sef;

    return {
      id: currentTdId || undefined,
      arpNo: data.arpNo,
      pin: data.pin,
      octTctNo: data.octTctNo,
      lotNo: data.lotNo,
      ownerName: data.ownerName,
      ownerAddress: data.ownerAddress,
      adminName: data.adminName,
      adminAddress: data.adminAddress,

      municipality: data.municipality,
      province: data.province,
      barangay: data.barangay,
      street: data.street,
      northBoundary: data.northBoundary,
      eastBoundary: data.eastBoundary,
      southBoundary: data.southBoundary,
      westBoundary: data.westBoundary,

      assessmentLevel: data.assessmentLevel,

      totalLandMarketValue: landTotal,
      totalPlantsTreesMarketValue: plantTotal,
      totalMarketValue: totalMV,
      assessedValue: assessedVal,

      basicTax,
      sef,
      totalTax,

      status: data.status,

      landEntries: data.landEntries,
      plantEntries: data.plantEntries
    };
  };

  useEffect(() => {
    const maybeId = (window as any).__editTdId;
    if (!maybeId) return;

    const id = String(maybeId);
    (window as any).__editTdId = null;
    setCurrentTdId(id);

    fetchAssessmentById(id)
      .then((td: any) => {
        setFormData({
          arpNo: td.arpNo || '',
          pin: td.pin || '',
          octTctNo: td.octTctNo || '',
          lotNo: td.lotNo || '',
          ownerName: td.owner || '',
          ownerAddress: td.ownerAddress || '',
          adminName: td.adminName || '',
          adminAddress: td.adminAddress || '',

          municipality: td.municipality || 'Magarao',
          province: td.province || '',
          barangay: td.barangay || '',
          street: td.street || '',
          northBoundary: td.northBoundary || '',
          eastBoundary: td.eastBoundary || '',
          southBoundary: td.southBoundary || '',
          westBoundary: td.westBoundary || '',

          landEntries: td.landEntries || [
            { classification: '', subclass: '', area: 0, actualUse: '', unitValue: 0, marketValue: 0 }
          ],

          plantEntries: td.plantEntries || [
            {
              productClass: '',
              areaPlanted: 0,
              totalNumber: 0,
              nonFruitBearing: 0,
              fruitBearing: 0,
              age: '',
              unitPrice: 0,
              marketValue: 0
            }
          ],

          totalMarketValue: td.totalMarketValue || 0,
          assessmentLevel: td.assessmentLevel ?? 0.20,
          assessedValue: td.assessedValue || 0,

          basicTax: td.basicTax || 0,
          sef: td.sef || 0,
          totalTax: td.totalTax || 0,

          status: td.status || 'Draft'
        });
      })
      .catch(() => {
        alert('Failed to load assessment for editing.');
      });
  }, []);

  const handleSaveDraft = async () => {
    try {
      const payload = buildPayload({ status: 'Draft' } as any);
      payload.status = 'Draft';

      const result = await createAssessmentDraft(payload);
      if (result?.id) setCurrentTdId(result.id);

      alert('Draft saved successfully!');
    } catch (e: any) {
      alert(`Save draft failed: ${e?.message || String(e)}`);
    }
  };

  const handleComputeAssessment = async () => {
    try {
      const landTotal = formData.landEntries.reduce((sum, entry: any) => sum + (entry.marketValue || 0), 0);
      const plantTotal = formData.plantEntries.reduce((sum, entry: any) => sum + (entry.marketValue || 0), 0);
      const totalMV = landTotal + plantTotal;
      const assessedVal = totalMV * (formData.assessmentLevel || 0);

      const basicTax = assessedVal * 0.01;
      const sef = basicTax * 0.01;
      const totalTax = basicTax + sef;

      setFormData((prev) => ({
        ...prev,
        totalMarketValue: totalMV,
        assessedValue: assessedVal,
        basicTax,
        sef,
        totalTax,
        status: 'Pending'
      }));

      const payload = buildPayload({
        totalMarketValue: totalMV,
        assessedValue: assessedVal,
        basicTax,
        sef,
        totalTax,
        status: 'Pending'
      } as any);

      if (currentTdId) {
        await updateAssessment(currentTdId, { ...payload, status: 'Pending' });
      } else {
        const res = await createAssessmentDraft({ ...payload, status: 'Pending' });
        if (res?.id) setCurrentTdId(res.id);
      }

      alert(
        `Assessment computed!\nTotal Market Value: ₱${totalMV.toLocaleString()}\nAssessed Value: ₱${assessedVal.toLocaleString()}`
      );
    } catch (e: any) {
      alert(`Compute failed: ${e?.message || String(e)}`);
    }
  };



  const canGenerateNotice =
    // Enable notice generation when user is on the Summary & Assessment tab.
    (window as any).__activeTab === 4 || activeTab === 4;


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Real Property Field Appraisal & Assessment</h1>
          <p className="text-gray-600">Digital Assessment Form - Complete all sections to generate assessment</p>
        </div>
      </div>


      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="border-b border-gray-200">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 text-sm whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-600 text-green-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          <ActiveTabComponent formData={formData} setFormData={setFormData} />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            {currentTdId ? `Saved TD ID: ${currentTdId}` : 'Last saved: Never'} • {formData.status}
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSaveDraft}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              title={currentTdId ? 'Save as Draft' : 'Create Draft'}
            >
              <Save className="w-4 h-4" />
              Save Draft
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={handleComputeAssessment}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Calculator className="w-4 h-4" />
                Compute Assessment
              </button>

              <button
                onClick={() => printAssessmentNotice(buildPayload() as any)}
                disabled={false}
                title={'Generate Notice of Assessment'}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                  canGenerateNotice
                    ? 'bg-green-700 border-green-700 text-white hover:bg-green-800'
                    : 'bg-green-700 border-green-700 text-white hover:bg-green-800'
                }`}
              >
                <Printer className="w-4 h-4" />
                Generate Notice
              </button>
            </div>

            <button
              onClick={() => printAssessmentForm(formData)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>

          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={() => setActiveTab(Math.max(0, activeTab - 1))}
          disabled={activeTab === 0}
          className={`px-6 py-2 rounded-lg transition-colors ${
            activeTab === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Previous
        </button>
        <button
          onClick={() => setActiveTab(Math.min(tabs.length - 1, activeTab + 1))}
          disabled={activeTab === tabs.length - 1}
          className={`px-6 py-2 rounded-lg transition-colors ${
            activeTab === tabs.length - 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-green-600 text-white hover:bg-green-700'
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}

