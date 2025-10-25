import { OmitType } from '@nestjs/swagger';
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';

const Species = ['Dog', 'Cat', 'Bird', 'Fish', 'Reptile'] as const;

export class AnimalDto {
  @IsInt()
  id: number;

  @IsString({ message: 'Name must be a string' })
  name: string;

  @IsIn(Species)
  species: (typeof Species)[number];

  @IsInt()
  age: number;

  @IsOptional()
  @IsString()
  color?: string;
}

export class CreateAnimalDto extends OmitType(AnimalDto, ['id'] as const) {}
