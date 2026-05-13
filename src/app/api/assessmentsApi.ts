export type AssessmentListItem = {
  id: string;
  td_no: string | null;
  arp_no: string | null;
  pin: string | null;
  owner_name: string | null;
  classification?: string | null;
  location?: string | null;

  area?: number | null;
  market_value?: number | null;
  assessment_level?: number | null;
  assessed_value?: number | null;

  basic_tax?: number | null;
  sef?: number | null;
  total_tax?: number | null;

  status?: string | null;
  updated_at?: string | null;
};

// Frontend uses camelCase; backend uses snake_case.
function mapHeaderToFrontend(header: any) {
  return {
    id: header.id,
    taxDecNo: header.td_no,
    arpNo: header.arp_no,
    pin: header.pin,
    owner: header.owner_name,
    municipality: header.municipality,
    province: header.province,
    barangay: header.barangay,
    street: header.street,
    northBoundary: header.north_boundary,
    eastBoundary: header.east_boundary,
    southBoundary: header.south_boundary,
    westBoundary: header.west_boundary,
    assessmentLevel: header.assessment_level,

    totalMarketValue: header.total_market_value,
    assessedValue: header.assessed_value,
    basicTax: header.basic_tax,
    sef: header.sef,
    totalTax: header.total_tax,

    status: header.status,
    createdAt: header.created_at,
    updatedAt: header.updated_at
  };
}

export async function createAssessmentDraft(payload: any) {
  const res = await fetch('http://localhost:3001/api/assessments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const t = await res.text().catch(() => '');
    throw new Error(`Failed to create draft: ${res.status} ${t}`);
  }

  return res.json();
}

export async function updateAssessment(id: string, payload: any) {
  const res = await fetch(`http://localhost:3001/api/assessments/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const t = await res.text().catch(() => '');
    throw new Error(`Failed to update: ${res.status} ${t}`);
  }

  return res.json();
}

export async function fetchAssessmentsList(params?: { query?: string; year?: string }) {
  const url = new URL('http://localhost:3001/api/assessments');
  if (params?.query) url.searchParams.set('query', params.query);
  if (params?.year) url.searchParams.set('year', params.year);

  const res = await fetch(url.toString());
  if (!res.ok) {
    const t = await res.text().catch(() => '');
    throw new Error(`Failed to fetch assessments: ${res.status} ${t}`);
  }

  const rows = await res.json();
  return (rows as any[]).map(mapHeaderToFrontend);
}

export async function fetchAssessmentById(id: string) {
  const res = await fetch(`http://localhost:3001/api/assessments/${encodeURIComponent(id)}`);
  if (!res.ok) {
    const t = await res.text().catch(() => '');
    throw new Error(`Failed to fetch assessment: ${res.status} ${t}`);
  }
  const header = await res.json();

  const frontendHeader = mapHeaderToFrontend(header);

  return {
    ...frontendHeader,
    landEntries: (header.landEntries || []).map((e: any) => ({
      classification: e.classification,
      subclass: e.subclass,
      area: e.area,
      actualUse: e.actualUse,
      unitValue: e.unitValue,
      marketValue: e.marketValue
    })),
    plantEntries: (header.plantEntries || []).map((e: any) => ({
      productClass: e.productClass,
      areaPlanted: e.areaPlanted,
      totalNumber: e.totalNumber,
      nonFruitBearing: e.nonFruitBearing,
      fruitBearing: e.fruitBearing,
      age: e.age,
      unitPrice: e.unitPrice,
      marketValue: e.marketValue
    }))
  };
}

