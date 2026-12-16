import { z } from 'zod';


export const PageSchema = z.coerce
  .number()
  .int('page ต้องเป็นจำนวนเต็ม')
  .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
  .default(1);

export const LimitSchema = z.coerce
  .number()
  .int('limit ต้องเป็นจำนวนเต็ม')
  .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
  .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
  .default(10);


export const SearchSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});
export type SearchDto = z.infer<typeof SearchSchema>;


export const DateStringSchema = z
  .string({ error: 'วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD' })
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD')
  .refine((value) => {
    
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return true;
    const [y, m, d] = value.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return (
      dt.getUTCFullYear() === y &&
      dt.getUTCMonth() === m - 1 &&
      dt.getUTCDate() === d
    );
  }, 'ไม่มีวันที่นี้อยู่จริงในปฏิทิน');


export const optionalNonNegInt = (name: string) =>
  z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.coerce
      .number()
      .int(`${name} ต้องเป็นจำนวนเต็ม`)
      .min(0, `${name} ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป`)
      .optional(),
  );


export const notEmpty = {
  check: (data: object) => Object.keys(data).length > 0,
  message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
};
