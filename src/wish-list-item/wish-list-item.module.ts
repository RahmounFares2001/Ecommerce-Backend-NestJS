import { Module } from '@nestjs/common';
import { WishlistService } from './wish-list-item.service';
import { WishlistController } from './wish-list-item.controller';

@Module({
  controllers: [WishlistController],
  providers: [WishlistService],
})
export class WishListItemModule {}
