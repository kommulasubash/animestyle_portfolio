import { CAMPUS_SIGNS } from '@/lib/brand/tokens/SignSystem'
import {
  CampusBanner,
  BuildingNameplate,
  DepartmentSign,
  WayfindingSystem,
} from '@/lib/brand/signs'

export function CampusSignage() {
  return (
    <group name="campus-signage-system">
      {/* Renders all wayfinding arrows and totems */}
      <WayfindingSystem />
      
      {/* Render all specific building and department signs */}
      {CAMPUS_SIGNS.map((sign) => {
        switch (sign.type) {
          case 'campus_banner':
            return <CampusBanner key={sign.id} content={sign} animate />
          case 'building_nameplate':
            return <BuildingNameplate key={sign.id} content={sign} />
          case 'department_sign':
            return <DepartmentSign key={sign.id} content={sign} />
          default:
            return null
        }
      })}
    </group>
  )
}
