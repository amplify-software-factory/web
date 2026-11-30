export interface SettingsSecurity {
  passwordChangedDaysAgo: number | null
  sessionLocations: string[]
  twoFactorEnabled: boolean
}

export async function getSettingsSecurity(): Promise<SettingsSecurity> {
  return { passwordChangedDaysAgo: null, sessionLocations: [], twoFactorEnabled: false }
}

// TODO: backend gap: no two-factor mutation exists yet; the page shows the error until one does.
export async function updateSettingsTwoFactor(_enabled: boolean): Promise<void> {
  throw new Error('Two-factor authentication is not connected to the backend yet.')
}
