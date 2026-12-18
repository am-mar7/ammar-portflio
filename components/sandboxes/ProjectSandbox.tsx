'use client';

import { ProjectSandboxType } from '@/types/project';
import DarbMobileSandbox from './DarbMobileSandbox';
import ActivoBilingualSandbox from './ActivoBilingualSandbox';
import WhispyrDashboardSandbox from './WhispyrDashboardSandbox';
import MedicalViewportSandbox from './MedicalViewportSandbox';
import B2BFunnelSandbox from './B2BFunnelSandbox';
import HybridSearchSandbox from './HybridSearchSandbox';
import FocusLockSandbox from './FocusLockSandbox';

export default function ProjectSandbox({ type }: { type?: ProjectSandboxType }) {
  if (!type) return null;

  switch (type) {
    case 'mobile-sim':
      return <DarbMobileSandbox />;
    case 'bilingual-store':
      return <ActivoBilingualSandbox />;
    case 'kpi-customizer':
      return <WhispyrDashboardSandbox />;
    case 'medical-3d':
      return <MedicalViewportSandbox />;
    case 'b2b-funnel':
      return <B2BFunnelSandbox />;
    case 'hybrid-search':
      return <HybridSearchSandbox />;
    case 'focus-lock':
      return <FocusLockSandbox />;
    default:
      return null;
  }
}
