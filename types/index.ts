export interface Startup {
  id: string;
  name: string;
  logo: string;
  tagline: string;
  sector: string;
  stage: string;
  location: string;
  foundedYear: number;
  teamSize: number;
  description: string;
  traction: string;
  askAmount: string;
  website: string;
  founders: Founder[];
  events: string[];
  tags: string[];
  featured: boolean;
}

export interface Founder {
  name: string;
  role: string;
  linkedin: string;
}

export interface Event {
  id: string;
  name: string;
  type: 'tuesday' | 'accelerator' | 'demo-day' | 'workshop';
  date: string;
  description: string;
  startupCount: number;
}

export interface FilterState {
  sector: string;
  stage: string;
  event: string;
  search: string;
}
