export function fetchEquipment(): Promise<any[]>
export function fetchHiddenEquipment(): Promise<string[]>
export function fetchHiddenEquipmentDetails(): Promise<{ slug: string; name: string }[]>
export function restoreEquipmentApi(slug: string): Promise<any>
export function deleteHiddenEquipmentApi(slug: string): Promise<any>
export function fetchEquipmentBySlug(slug: string): Promise<any>
export function saveEquipment(item: any): Promise<any>
export function deleteEquipmentApi(slug: string): Promise<any>
export function saveNews(item: any): Promise<any>
export function deleteNewsApi(id: number): Promise<any>
export function fetchHiddenNews(): Promise<any[]>
export function restoreNewsApi(id: number): Promise<any>
export function purgeNewsApi(id: number): Promise<any>
export function fetchHiddenPartners(): Promise<any[]>
export function fetchSurveyResponses(): Promise<any[]>
export function restorePartnerApi(id: number): Promise<any>
export function purgePartnerApi(id: number): Promise<any>
export function saveTranslation(entry: { key: string; lang: string; value: string }): Promise<any>
export function fetchPartners(): Promise<any[]>
export function savePartner(partner: any): Promise<any>
export function updatePartner(id: number, partner: any): Promise<any>
export function deletePartnerApi(id: number): Promise<any>
export function getAdminSession(): Promise<{ authenticated: boolean }>
export function loginAdmin(username: string, password: string): Promise<any>
export function logoutAdmin(): Promise<any>
export function seedDatabase(data: any[]): Promise<any>
