export interface ResourceType {
  id: string;
  name: string;
  icon: string;
  resources: Resource[];
}

export interface Resource {
  id: string;
  name: string;
  description?: string;
  capacity?: number;
  features?: string[];
}

export const RESOURCE_TYPES: ResourceType[] = [
  {
    id: 'rooms',
    name: 'Rooms',
    icon: '🏢',
    resources: [
      { id: 'room-1', name: 'Conference Room A', capacity: 10, features: ['Projector', 'Whiteboard'] },
      { id: 'room-2', name: 'Conference Room B', capacity: 6, features: ['TV', 'Video Conferencing'] },
      { id: 'room-3', name: 'Meeting Room C', capacity: 4, features: ['Whiteboard'] }
    ]
  },
  {
    id: 'cars',
    name: 'Cars',
    icon: '🚗',
    resources: [
      { id: 'car-1', name: 'Company Car 1', description: 'Toyota Camry' },
      { id: 'car-2', name: 'Company Car 2', description: 'Honda Accord' },
      { id: 'car-3', name: 'Company Car 3', description: 'Ford Fusion' }
    ]
  },
  {
    id: 'devices',
    name: 'Devices',
    icon: '💻',
    resources: [
      { id: 'device-1', name: 'Laptop 1', description: 'MacBook Pro' },
      { id: 'device-2', name: 'Laptop 2', description: 'Dell XPS' },
      { id: 'device-3', name: 'Projector 1', description: 'Epson EB-U42' }
    ]
  }
];

export const getResourceTypeById = (id: string): ResourceType | undefined => {
  return RESOURCE_TYPES.find(type => type.id === id);
};