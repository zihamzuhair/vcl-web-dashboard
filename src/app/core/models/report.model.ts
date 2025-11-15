export interface Report {
  id: string;
  name: string;
  type: 'sales' | 'analytics' | 'customer' | 'financial';
  generatedDate: Date;
  status: 'completed' | 'processing' | 'failed';
  size: string;
  createdBy: string;
}

