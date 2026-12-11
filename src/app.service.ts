import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {
  constructor(private readonly db: PrismaService) {}
  
  FavPoi(poiId: number, userId: number) {
    return this.db.poi.update({
      where: {id: poiId},
      data: {
        favourite: {
          connect: {
            id: userId
          }
        }
      }
    })
  }


  getHello(): string {
    return 'Hello World!';
  }
}
