// Import generated Prisma types (replaces your manual interfaces)
export type {
  Company,      // Now has contractorType, services, avgProjectValue, etc.
  User,         // Now has jobTitle, experience, certifications, etc.
  Job,          // Now has serviceTypeId, projectType, buildingType, etc.
  ServiceType,  // Brand new
  Subscription, // Brand new
  Invoice,      // Brand new
  Component,    // Brand new
  CostTemplate,
  AuditLog,
  ApiKey,
  SystemConfig
} from '../generated/prisma'

// Keep custom API/app types (not database models)
export interface UploadResponse {
  jobId: string
  uploadUrl: string
  uploadFields: Record<string, string>
}

// Useful composite types for your app
export interface JobWithDetails extends Job {
  company: Company
  user: User
  serviceType: ServiceType
  components: Component[]
}