import { Type } from "class-transformer"
import { IsArray, IsBoolean, IsNumber, IsOptional, IsString, ValidateNested } from "class-validator"
import { MessageModel } from "./services.dto"

class OtherItem {
    @ValidateNested()
    @Type(() => MessageModel)
    key: MessageModel; // { uz: "Шумоподавление", ru: "Shumni kamaytirish" }
  
    @IsOptional()
    @IsString()
    value_ru?: string; // "+" yoki raqam
    @IsOptional()
    @IsString()
    value_uz?: string;
  }

export class CreateHearingToolDto {
    @IsString()
    img: string
    @ValidateNested({ each: true })
    @Type(() => MessageModel)
    name: string
    @IsString()
    price: string
    @IsNumber()
    company_id: number
    @IsNumber()
    @IsOptional()
    catalog_id?: number
    @IsBoolean()
    inCash: boolean
    @ValidateNested({ each: true })
    @Type(() => MessageModel)
    description: string

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => OtherItem)
    other?: OtherItem[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => OtherItem)
    anotherOther?: OtherItem[];

    @IsString()
    imgRange: string 
}

export class UpdateHearingToolDto {
    @IsString()
    @IsOptional()
    img?: string
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => MessageModel)
    name?: MessageModel
    @IsString()
    @IsOptional()
    price?: string
    @IsNumber()
    @IsOptional()
    company_id: number
    @IsNumber()
    @IsOptional()
    catalog_id?: number
    @IsBoolean()
    @IsOptional()
    inCash?: boolean
    @ValidateNested({ each: true })
    @Type(() => MessageModel)
    @IsOptional()
    description?: string

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => OtherItem)
    other?: OtherItem[]

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => OtherItem)
    anotherOther?: OtherItem[];
    
    @IsString()
    imgRange: string
}