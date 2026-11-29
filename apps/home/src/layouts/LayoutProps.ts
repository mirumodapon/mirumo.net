import type { ReactNode } from 'react'
import type { GlobalConfig, WorkspaceConfig } from '../config'

export type LayoutProps = {
  global: GlobalConfig
  workspace: WorkspaceConfig
  stage: number
  onNextStage?: () => void
  corner?: ReactNode
}
