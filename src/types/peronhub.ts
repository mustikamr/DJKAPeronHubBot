export type ValidationStatus = 'Tervalidasi' | 'Belum Tervalidasi';

export type UserAudience = 'Badan Usaha / Operator' | 'Awak Sarana / SDM' | 'Semua Pengguna';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface KnowledgeServiceRecord {
  service_id: string;
  module_name: string;
  service_name: string;
  service_description: string;
  audience: UserAudience;
  kbli?: string | null;
  keywords: string[];
  requirements: string[];
  workflow: string[];
  estimated_time: string | null;
  legal_basis: string | null;
  obligations?: string[];
  additional_info?: string[];
  faq: ServiceFAQ[];
  module_url: string | null;
  pic_name: string | null;
  pic_contact: string | null;
  source_document: string;
  effective_date: string | null;
  last_updated: string;
  validation_status: ValidationStatus;
  content_owner: string;
  in_catalog?: boolean;
  conflict_group?: string;
}

export type AgentIntent =
  | 'rekomendasi_modul'
  | 'persyaratan_dokumen'
  | 'alur_dan_waktu'
  | 'klarifikasi'
  | 'eskalasi'
  | 'penolakan_kewenangan'
  | 'informasi_umum';

export interface RecommendedModuleItem {
  service_id: string;
  module_name: string;
  service_name: string;
  reason: string;
  module_url: string | null;
}

export interface SourceReferenceItem {
  service_id: string;
  source_document: string;
  content_owner: string;
  effective_date: string | null;
  last_updated: string;
  module_name: string;
}

export interface EscalationInfo {
  needed: boolean;
  reason: string | null;
  pic_name: string | null;
  pic_contact: string | null;
  contact_available: boolean;
}

export interface StructuredAgentResponse {
  intent: AgentIntent;
  main_answer: string;
  needs_clarification: boolean;
  clarification_question: string | null;
  clarification_options: string[];
  recommended_modules: RecommendedModuleItem[];
  document_requirements: string[];
  workflow_steps: string[];
  estimated_time: string | null;
  unavailable_notes: string | null;
  source_references: SourceReferenceItem[];
  escalation: EscalationInfo;
  guardrail_notice: string | null;
  clarification_count?: number;
}

export interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  structured?: StructuredAgentResponse;
  isError?: boolean;
}

export interface StarterPromptItem {
  id: string;
  label: string;
  category: string;
  prompt: string;
}
