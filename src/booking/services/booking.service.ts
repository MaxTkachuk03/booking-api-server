import { Injectable } from '@nestjs/common';
import { CreateBookingDto } from '../dto/create-booking.dto';
import { UpdateBookingDto } from '../dto/update-booking.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from '../entities/booking.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
  ) {}

  createBooking(createBookingDto: CreateBookingDto) {
    return 'This action adds a new booking';
  }

  updateBooking(id: string, updateBookingDto: UpdateBookingDto) {
    return `This action updates a #${id} booking`;
  }

  findAllBookings() {
    return `This action returns all booking`;
  }

  findOneBooking(id: string) {
    return `This action returns a #${id} booking`;
  }

  removeBooking(id: string) {
    return `This action removes a #${id} booking`;
  }
}
