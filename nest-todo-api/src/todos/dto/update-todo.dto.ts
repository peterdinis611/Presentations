import { IsBoolean, IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateTodoDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  text?: string;

  @IsOptional()
  @IsBoolean()
  hotovo?: boolean;
}
