import type { LivingEntity } from "../entities/LivingEntity";
import type { EnemyType } from "../types";

export interface IEnemyFactory {
  createEnemy(type: EnemyType, x: number, y: number): LivingEntity;
}
