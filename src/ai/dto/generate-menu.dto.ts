import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class GenerateMenuDto {
  @IsString({ message: 'Deskripsi keinginan harus berupa teks.' })
  @IsNotEmpty({ message: 'Deskripsi keinginan tidak boleh kosong.' })
  @MinLength(3, { message: 'Deskripsi minimal 3 karakter.' })
  @MaxLength(300, { message: 'Deskripsi maksimal 300 karakter.' })
  prompt!: string;
}