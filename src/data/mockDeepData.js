export const MOCK_DEEP_DATA = {
  temporal: [
    { date: '1 Jan', HANKAM: 12, POLITIK: 4, EKONOMI: 2, IDEOLOGI: 5, SOSIAL: 3, BUDAYA: 1 },
    { date: '5 Jan', HANKAM: 8, POLITIK: 7, EKONOMI: 5, IDEOLOGI: 3, SOSIAL: 6, BUDAYA: 2 },
    { date: '10 Jan', HANKAM: 15, POLITIK: 2, EKONOMI: 1, IDEOLOGI: 8, SOSIAL: 2, BUDAYA: 0 },
    { date: '15 Jan', HANKAM: 22, POLITIK: 10, EKONOMI: 8, IDEOLOGI: 12, SOSIAL: 9, BUDAYA: 4 },
    { date: '20 Jan', HANKAM: 18, POLITIK: 5, EKONOMI: 4, IDEOLOGI: 7, SOSIAL: 5, BUDAYA: 2 },
    { date: '25 Jan', HANKAM: 25, POLITIK: 14, EKONOMI: 12, IDEOLOGI: 15, SOSIAL: 11, BUDAYA: 6 },
    { date: '30 Jan', HANKAM: 10, POLITIK: 6, EKONOMI: 9, IDEOLOGI: 4, SOSIAL: 7, BUDAYA: 3 },
  ],
  radar: [
    { target: 'IDEOLOGI', A1: 80, B2: 60, fullMark: 100 },
    { target: 'POLITIK', A1: 90, B2: 50, fullMark: 100 },
    { target: 'EKONOMI', A1: 60, B2: 80, fullMark: 100 },
    { target: 'SOSIAL', A1: 70, B2: 75, fullMark: 100 },
    { target: 'BUDAYA', A1: 40, B2: 55, fullMark: 100 },
    { target: 'HANKAM', A1: 100, B2: 95, fullMark: 100 },
  ],
  composition: [
    { name: 'Kontak Tembak', value: 45 },
    { name: 'Penyerangan Pos/Warga', value: 30 },
    { name: 'Provokasi Sosmed/Siber', value: 25 },
    { name: 'Lacak Sinyal/Drone', value: 20 },
    { name: 'Sebar Brosur/Spanduk', value: 15 },
    { name: 'Gangguan Nakes/Guru', value: 10 },
  ],
  scatter: [
    { name: 'Lap. A', impact: 4, trust: 1, type: 'HANKAM', size: 120 },
    { name: 'Lap. B', impact: 3, trust: 2, type: 'POLITIK', size: 80 },
    { name: 'Lap. C', impact: 2, trust: 1, type: 'IDEOLOGI', size: 50 },
    { name: 'Lap. D', impact: 4, trust: 3, type: 'HANKAM', size: 150 },
    { name: 'Lap. E', impact: 1, trust: 2, type: 'SOSIAL', size: 30 },
    { name: 'Lap. F', impact: 3, trust: 1, type: 'HANKAM', size: 90 },
    { name: 'Lap. G', impact: 2, trust: 3, type: 'BUDAYA', size: 40 },
    { name: 'Lap. H', impact: 4, trust: 2, type: 'EKONOMI', size: 100 },
    { name: 'Lap. I', impact: 3, trust: 3, type: 'IDEOLOGI', size: 70 },
    { name: 'Lap. J', impact: 2, trust: 2, type: 'POLITIK', size: 60 },
  ],
  kpi: {
    totalReports: 1245,
    criticalThreats: 89,
    a1Reliability: "68%",
    activeHotspots: 14
  }
};
