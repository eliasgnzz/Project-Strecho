import {
  S1_CSHARP_CONTRACTS,
  S1_DIAGRAMS,
  S1_DOCUMENT_CONTROL,
  S1_FOLDER_TREE,
  S1_NAMESPACES_ASMDEF,
  S1_PARTS,
  S1_SECTIONS_PART1,
} from './sprintOne/part1_arch_player_camera';
import { S1_SECTIONS_PART2 } from './sprintOne/part2_camera_interaction_inventory';
import {
  S1_ADR_RECORDS,
  S1_BACKLOG_TASKS,
  S1_CLOSURE_STATUS,
  S1_DOD_CHECKLIST,
  S1_DOR_CHECKLIST,
  S1_PREFABS,
  S1_SCENES,
  S1_SCRIPTABLE_OBJECTS,
  S1_SECTIONS_PART3,
} from './sprintOne/part3_persistence_qa_backlogs_closure';
import { SprintOnePartId, SprintOneSection } from './sprintOne/types';

export * from './sprintOne/types';
export {
  S1_ADR_RECORDS,
  S1_BACKLOG_TASKS,
  S1_CLOSURE_STATUS,
  S1_CSHARP_CONTRACTS,
  S1_DIAGRAMS,
  S1_DOCUMENT_CONTROL,
  S1_DOD_CHECKLIST,
  S1_DOR_CHECKLIST,
  S1_FOLDER_TREE,
  S1_NAMESPACES_ASMDEF,
  S1_PARTS,
  S1_PREFABS,
  S1_SCENES,
  S1_SCRIPTABLE_OBJECTS,
};

export const S1_ALL_SECTIONS: readonly SprintOneSection[] = [
  ...S1_SECTIONS_PART1,
  ...S1_SECTIONS_PART2,
  ...S1_SECTIONS_PART3,
];

export function getSprintOneSectionsByPart(partId: SprintOnePartId): readonly SprintOneSection[] {
  return S1_ALL_SECTIONS.filter((section) => section.partId === partId);
}
