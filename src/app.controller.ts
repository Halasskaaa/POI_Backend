import { Body, Controller, Get, Param, Post, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import { FavDto } from './dtos/fav.dto.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }

  @Post('/poi/:id:favourite')
  favPoi(
    @Param('id') poiId: string,
    @Body() body: FavDto
  ) {
    return this.appService.FavPoi(
      Number(poiId),
      body.userId
    )
  }
}
