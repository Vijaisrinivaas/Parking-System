import { apiGet, apiPatch, apiPost } from './api';
import type { PricingRule } from '../types/parking';

export type CreatePricingRuleInput = Omit<PricingRule, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdatePricingRuleInput = Partial<CreatePricingRuleInput>;

export function getPricingRules(): Promise<PricingRule[]> {
  return apiGet<PricingRule[]>('pricing');
}

export function createPricingRule(input: CreatePricingRuleInput): Promise<PricingRule> {
  return apiPost<PricingRule>('pricing', input);
}

export function updatePricingRule(
  id: string,
  input: UpdatePricingRuleInput
): Promise<PricingRule> {
  return apiPatch<PricingRule>(`pricing/${encodeURIComponent(id)}`, input);
}
