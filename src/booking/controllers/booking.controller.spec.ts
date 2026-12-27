/* eslint-disable @typescript-eslint/await-thenable */
import { Test, TestingModule } from '@nestjs/testing';
import { BookingController } from './booking.controller';
import { BookingService } from '../services/booking.service';
import { CreateBookingDto } from '../dto/create-booking.dto';
import { UpdateBookingDto } from '../dto/update-booking.dto';

describe('BookingController', () => {
  let controller: BookingController;

  const mockedServices = {
    createBooking: jest.fn(),
    updateBooking: jest.fn(),
    findAllBookings: jest.fn(),
    findOneBooking: jest.fn(),
    removeBooking: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [BookingController],
      providers: [
        {
          provide: BookingService,
          useValue: mockedServices,
        },
      ],
    }).compile();

    controller = module.get<BookingController>(BookingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call create booking with dto', async () => {
    const testCreateDto: CreateBookingDto = {
      room_id: '1234567890_1',
      user_id: '123_1',
      startTime: '2026-12-14T10:00:00.000Z',
      endTime: '2026-12-14T11:00:00.000Z',
    };

    const expectedResult = { id: '1', ...testCreateDto };

    mockedServices.createBooking.mockResolvedValue(expectedResult);

    const result = await controller.createBooking(testCreateDto);

    expect(mockedServices.createBooking).toHaveBeenCalledWith(testCreateDto);
    expect(mockedServices.createBooking).toHaveBeenCalledTimes(1);
    expect(result).toEqual(expectedResult);
  });

  it('should call update booking with dto', async () => {
    const testUpdateDto: UpdateBookingDto = {
      startTime: '2026-12-15T12:00:00.000Z',
      endTime: '2026-12-15T13:00:00.000Z',
    };

    const expectedResult = { id: '1', ...testUpdateDto };

    mockedServices.updateBooking.mockResolvedValue(expectedResult);

    const result = await controller.updateBooking('1', testUpdateDto);

    expect(mockedServices.updateBooking).toHaveBeenCalledWith(
      '1',
      testUpdateDto,
    );
    expect(mockedServices.updateBooking).toHaveBeenCalledTimes(1);
    expect(result).toEqual(expectedResult);
  });

  it('should call find all booking with dto', async () => {
    const expectedList = [
      {
        id: '1',
        room_id: 'room-1',
        user_id: 'user-1',
        startTime: '2026-12-14T10:00:00.000Z',
        endTime: '2026-12-14T11:00:00.000Z',
      },
    ];

    mockedServices.findAllBookings.mockResolvedValue(expectedList);

    const result = await controller.findAllBookings();

    expect(mockedServices.findAllBookings).toHaveBeenCalledTimes(1);
    expect(result).toEqual(expectedList);
  });

  it('should find id of booking with dto', async () => {
    const testFindBooking: CreateBookingDto = {
      room_id: 'room-1',
      user_id: 'user-1',
      startTime: '2026-12-14T10:00:00.000Z',
      endTime: '2026-12-14T11:00:00.000Z',
    };

    const expectedResult = { id: '1', ...testFindBooking };

    mockedServices.findOneBooking.mockResolvedValue(expectedResult);

    const result = await controller.findOneBooking('1');

    console.log('result: ', result);
    console.log('expectedResult: ', expectedResult);

    expect(mockedServices.findOneBooking).toHaveBeenCalledTimes(1);
    expect(mockedServices.findOneBooking).toHaveBeenCalledWith('1');
    expect(result).toEqual(expectedResult);
  });

  it('should delete booking woth dto', async () => {
    const expectedResult = { deleted: true };

    mockedServices.removeBooking.mockResolvedValue(expectedResult);

    const result = await controller.removeBooking('46');

    expect(mockedServices.removeBooking).toHaveBeenCalledTimes(1);
    expect(mockedServices.removeBooking).toHaveBeenCalledWith('46');
    expect(result).toEqual(expectedResult);
  });
});
