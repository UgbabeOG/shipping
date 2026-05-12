export interface ShipData {
  id: string;
  name: string;
  type: 'Cargo' | 'Tanker' | 'Container' | 'Chemical';
  status: 'In Transit' | 'At Port' | 'Anchored' | 'Delayed';
  position: [number, number]; // [lat, lng]
  destination: string;
  eta: string;
  speed: number; // knots
  history: { date: string; lat: number; lng: number; event?: string }[];
  performance: { time: string; efficiency: number; fuel: number }[];
}

export const MOCK_SHIPS: ShipData[] = [
  {
    id: 'BAHRI-204',
    name: 'Bahri Abha',
    type: 'Cargo',
    status: 'In Transit',
    position: [24.7136, 46.6753], // Riyadh area (just for demo start)
    destination: 'Port of Rotterdam',
    eta: '2024-05-20T14:30:00Z',
    speed: 18.5,
    history: [
      { date: '2024-05-10', lat: 19.4326, lng: -99.1332, event: 'Departure' },
      { date: '2024-05-11', lat: 20.5, lng: -90.0 },
      { date: '2024-05-12', lat: 22.0, lng: -80.0 },
      { date: '2024-05-13', lat: 24.7136, lng: 46.6753 },
    ],
    performance: [
      { time: '08:00', efficiency: 92, fuel: 450 },
      { time: '10:00', efficiency: 88, fuel: 465 },
      { time: '12:00', efficiency: 94, fuel: 440 },
      { time: '14:00', efficiency: 91, fuel: 455 },
    ]
  },
  {
    id: 'BAHRI-772',
    name: 'Bahri Yanbu',
    type: 'Tanker',
    status: 'Delayed',
    position: [21.4858, 39.1925], // Jeddah
    destination: 'Singapore Port',
    eta: '2024-05-25T09:00:00Z',
    speed: 12.2,
    history: [
      { date: '2024-05-12', lat: 21.4858, lng: 39.1925, event: 'Engine Check' },
    ],
    performance: [
      { time: '08:00', efficiency: 75, fuel: 520 },
      { time: '10:00', efficiency: 72, fuel: 535 },
      { time: '12:00', efficiency: 70, fuel: 550 },
    ]
  }
];
