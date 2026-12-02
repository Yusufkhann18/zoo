import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { DogService } from './dog.service';

@Controller('dog')
export class DogController {
  constructor(private readonly DogService: DogService) {}
  @Get()
  public getHello(): string {
    return this.DogService.getHello();
  }
  @Get('greet/:id')
  public introduce(@Param() params: string, @Query() query: any): string {
    console.log('id: ', params);
    console.log('query: ', query);
    return this.DogService.introduce();
  }
  @Post('edit')
  public modifyDetail(@Body() body: any): string {
    console.log('body: ', body);
    return this.DogService.modifyDetail();
  }
}
