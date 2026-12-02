import { Controller, Get } from '@nestjs/common';
import { CatService } from './cat.service';
//localhost:3000/cat/
@Controller('cat')
export class CatController {
  constructor(private readonly CatService: CatService) {}
  @Get()
  public getHello(): string {
    return this.CatService.getHello();
  }
  @Get('greet')
  public introduce(): string {
    return this.CatService.introduce();
  }
}
