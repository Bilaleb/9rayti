import type { Lesson } from "../../../lib/types";
import { MATH_LESSONS } from "./math";
import { PC_LESSONS } from "./pc";
import { SVT_LESSONS } from "./svt";
import { PHILO_LESSONS } from "./philo";
import { ANGLAIS_LESSONS } from "./anglais";
import { FRANCAIS_LESSONS } from "./francais";
import { ARABE_LESSONS } from "./arabe";
import { HG_LESSONS } from "./hg";
import { EI_LESSONS } from "./ei";
import { TRADUCTION_LESSONS } from "./traduction";
import { SM_LESSONS, SI_SMB_LESSONS } from "./sm";
import { ECO_FR_LESSONS } from "./eco-gestion-fr";
import { LSH_LESSONS } from "./lsh";

export const LESSONS_OFFICIAL: Lesson[] = [
  ...MATH_LESSONS,
  ...PC_LESSONS,
  ...SVT_LESSONS,
  ...PHILO_LESSONS,
  ...ANGLAIS_LESSONS,
  ...FRANCAIS_LESSONS,
  ...ARABE_LESSONS,
  ...HG_LESSONS,
  ...EI_LESSONS,
  ...TRADUCTION_LESSONS,
  ...SM_LESSONS,
  ...SI_SMB_LESSONS,
  ...ECO_FR_LESSONS,
  ...LSH_LESSONS,
];

export {
  MATH_LESSONS,
  PC_LESSONS,
  SVT_LESSONS,
  PHILO_LESSONS,
  ANGLAIS_LESSONS,
  FRANCAIS_LESSONS,
  ARABE_LESSONS,
  HG_LESSONS,
  EI_LESSONS,
  TRADUCTION_LESSONS,
  SM_LESSONS,
  SI_SMB_LESSONS,
  ECO_FR_LESSONS,
  LSH_LESSONS,
};
