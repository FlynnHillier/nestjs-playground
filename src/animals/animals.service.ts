import { Injectable, Scope } from '@nestjs/common';
import { AnimalDto, CreateAnimalDto } from './dto/animal.dto';

@Injectable({
  scope: Scope.DEFAULT,
})
export class AnimalsService {
  private animals: AnimalDto[] = [];
  private animalCreationCount = 0;

  createAnimal(animal: CreateAnimalDto): AnimalDto {
    const newAnimal: AnimalDto = {
      id: ++this.animalCreationCount,
      ...animal,
    };
    this.animals.push(newAnimal);
    return newAnimal;
  }

  getAnimal(id: number): AnimalDto | undefined {
    return this.animals.find((animal) => animal.id === id);
  }
}
