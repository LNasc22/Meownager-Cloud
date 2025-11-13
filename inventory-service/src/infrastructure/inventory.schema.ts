import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export class InventoryItemDoc {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, default: 0 })
  quantity: number;
}

@Schema({ timestamps: true })
export class InventoryDocument extends Document {
  declare _id: Types.ObjectId;

  @Prop({ type: [InventoryItemDoc], default: [] })
  items: InventoryItemDoc[];
}

export const InventorySchema = SchemaFactory.createForClass(InventoryDocument);
