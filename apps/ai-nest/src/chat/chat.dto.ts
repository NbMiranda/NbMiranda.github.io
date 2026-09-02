import { IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator'

export class ChatDto {
  @IsString()
  @MinLength(2)
  @MaxLength(400)
  question!: string

  @IsOptional()
  @IsIn(['pt', 'en'])
  lang?: 'pt' | 'en'
}
