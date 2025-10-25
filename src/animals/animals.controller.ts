import {
  Body,
  Controller,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';
import { AnimalDto, CreateAnimalDto } from './dto/animal.dto';
import { AnimalsService } from './animals.service';

@Controller('animals')
export class AnimalsController {
  constructor(private readonly animalsService: AnimalsService) {}

  @Post()
  createAnimal(@Body() animal: CreateAnimalDto): AnimalDto {
    return this.animalsService.createAnimal(animal);
  }

  @Get(':id')
  @HttpCode(200)
  getAnimal(@Param('id') id: number): AnimalDto | undefined {
    const animal = this.animalsService.getAnimal(id);
    if (!animal) {
      throw new NotFoundException('Animal not found');
    }
    return animal;
  }
}
