import { z } from 'zod';
import { LimitSchema, notEmpty, PageSchema } from '../../common/schemas.js';

export const EquipmentTypeSchema = z.enum(['camera', 'laptop', 'sensor', 'projector']);
export const EquipmentStatusSchema = z.enum(['available', 'borrowed', 'repair']);

const EquipmentShape = z.object({
  name: z.string({ error: 'name ต้องเป็นข้อความ' }).trim()
    .min(1, 'ต้องระบุ name').max(120, 'name ต้องยาวไม่เกิน 120 อักขระ'),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z.number({ error: 'pricePerDay ต้องเป็นตัวเลข' })
    .int('pricePerDay ต้องเป็นจำนวนเต็ม')
    .min(0, 'pricePerDay ต้องไม่ติดลบ').max(5000, 'pricePerDay ต้องไม่เกิน 5000'),
  year: z.number({ error: 'year ต้องเป็นตัวเลข' }).int('year ต้องเป็นจำนวนเต็ม')
    .min(2550, 'year ต้องตั้งแต่ 2550 ขึ้นไป').max(2569, 'year ต้องไม่เกิน 2569'),
});


const repairRule = {
  check: (d: { status?: string; pricePerDay?: number }) =>
    !(d.status === 'repair' && d.pricePerDay !== undefined && d.pricePerDay !== 0),
  options: {
    message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
    path: ['pricePerDay'],
  },
};

export const CreateEquipmentSchema = EquipmentShape.refine(repairRule.check, repairRule.options);

export const UpdateEquipmentSchema = EquipmentShape
  .partial()
  .strict()
  .refine(notEmpty.check, { message: notEmpty.message })
  .refine(repairRule.check, repairRule.options);

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: PageSchema,
  limit: LimitSchema,
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
