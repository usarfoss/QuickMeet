import { ResourceType, Resource } from '@/config/resourceTypes';

const HR_PORTAL_BASE_URL = process.env.VITE_HR_PORTAL_API_URL;

export interface HREvent {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  resourceId: string;
  organizer: {
    id: string;
    name: string;
    email: string;
  };
}

export const hrPortalApi = {
  // Get events for a specific resource type
  async getEvents(resourceType: string): Promise<HREvent[]> {
    const response = await fetch(`${HR_PORTAL_BASE_URL}/events?type=${resourceType}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch events');
    }

    return response.json();
  },

  // Create a new event
  async createEvent(eventData: Partial<HREvent>): Promise<HREvent> {
    const response = await fetch(`${HR_PORTAL_BASE_URL}/events`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(eventData),
    });

    if (!response.ok) {
      throw new Error('Failed to create event');
    }

    return response.json();
  },

  // Get available resources
  async getResources(resourceType: string): Promise<Resource[]> {
    const response = await fetch(`${HR_PORTAL_BASE_URL}/resources?type=${resourceType}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch resources');
    }

    return response.json();
  },

  // Verify user session
  async verifySession(token: string): Promise<any> {
    const response = await fetch(`${HR_PORTAL_BASE_URL}/auth/verify`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Session verification failed');
    }

    return response.json();
  }
};