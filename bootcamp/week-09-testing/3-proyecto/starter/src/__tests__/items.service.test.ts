jest.mock('../repositories/items.repository');

import * as itemsRepo from '../repositories/items.repository';
import * as itemsService from '../services/items.service';

const mockFindAll = itemsRepo.findAllItems as jest.MockedFunction<typeof itemsRepo.findAllItems>;
const mockFindById = itemsRepo.findItemById as jest.MockedFunction<typeof itemsRepo.findItemById>;
const mockCreate = itemsRepo.createItem as jest.MockedFunction<typeof itemsRepo.createItem>;
const mockUpdate = itemsRepo.updateItem as jest.MockedFunction<typeof itemsRepo.updateItem>;
const mockDelete = itemsRepo.deleteItem as jest.MockedFunction<typeof itemsRepo.deleteItem>;

const itemBase = {
  _id: 'item-id-123',
  name: 'Poda de arboles',
  description: 'Mantenimiento de jardin',
  createdBy: 'client-id-abc',
  createdAt: new Date('2025-01-01'),
  updatedAt: new Date('2025-01-01'),
} as any;

const createDto = { name: 'Poda de arboles', description: 'Mantenimiento de jardin' };

describe('ItemsService — Unit Tests', () => {
  describe('getAll()', () => {
    it('should return all gardening services', async () => {
      mockFindAll.mockResolvedValue([itemBase]);

      await expect(itemsService.getAll()).resolves.toEqual([itemBase]);
      expect(mockFindAll).toHaveBeenCalledWith(undefined);
    });

    it('should pass the client filter to the repository', async () => {
      mockFindAll.mockResolvedValue([]);

      await itemsService.getAll('client-id-abc');

      expect(mockFindAll).toHaveBeenCalledWith('client-id-abc');
    });
  });

  describe('getById()', () => {
    it('should return the service when found', async () => {
      mockFindById.mockResolvedValue(itemBase);

      await expect(itemsService.getById('item-id-123')).resolves.toEqual(itemBase);
    });

    it('should throw AppError 404 when the service does not exist', async () => {
      mockFindById.mockResolvedValue(null);

      await expect(itemsService.getById('missing-id')).rejects.toMatchObject({
        statusCode: 404,
        message: 'Item not found',
      });
    });
  });

  describe('create()', () => {
    it('should create and return a gardening service', async () => {
      mockCreate.mockResolvedValue(itemBase);

      await expect(itemsService.create(createDto, 'client-id-abc')).resolves.toEqual(itemBase);
      expect(mockCreate).toHaveBeenCalledWith(createDto, 'client-id-abc');
    });
  });

  describe('update()', () => {
    it('should update the service when requester is the owner', async () => {
      const updated = { ...itemBase, name: 'Diseño de jardin' };
      mockFindById.mockResolvedValue(itemBase);
      mockUpdate.mockResolvedValue(updated);

      await expect(itemsService.update('item-id-123', { name: 'Diseño de jardin' }, 'client-id-abc', 'user'))
        .resolves.toEqual(updated);
      expect(mockUpdate).toHaveBeenCalledWith('item-id-123', { name: 'Diseño de jardin' });
    });

    it('should allow an admin to update any service', async () => {
      mockFindById.mockResolvedValue(itemBase);
      mockUpdate.mockResolvedValue(itemBase);

      await itemsService.update('item-id-123', { description: 'Plan mensual' }, 'worker-id', 'admin');

      expect(mockUpdate).toHaveBeenCalled();
    });

    it('should throw AppError 403 for a different client', async () => {
      mockFindById.mockResolvedValue(itemBase);

      await expect(itemsService.update('item-id-123', { name: 'Otro' }, 'other-client', 'user'))
        .rejects.toMatchObject({ statusCode: 403 });
      expect(mockUpdate).not.toHaveBeenCalled();
    });

    it('should throw AppError 404 when the service does not exist', async () => {
      mockFindById.mockResolvedValue(null);

      await expect(itemsService.update('missing-id', { name: 'Otro' }, 'client-id-abc', 'user'))
        .rejects.toMatchObject({ statusCode: 404 });
    });
  });

  describe('remove()', () => {
    it('should delete the service when requester is the owner', async () => {
      mockFindById.mockResolvedValue(itemBase);
      mockDelete.mockResolvedValue(itemBase);

      await expect(itemsService.remove('item-id-123', 'client-id-abc', 'user')).resolves.toBeUndefined();
      expect(mockDelete).toHaveBeenCalledWith('item-id-123');
    });

    it('should throw AppError 403 when requester is not owner or admin', async () => {
      mockFindById.mockResolvedValue(itemBase);

      await expect(itemsService.remove('item-id-123', 'other-client', 'user'))
        .rejects.toMatchObject({ statusCode: 403 });
      expect(mockDelete).not.toHaveBeenCalled();
    });

    it('should throw AppError 404 when the service does not exist', async () => {
      mockFindById.mockResolvedValue(null);

      await expect(itemsService.remove('missing-id', 'client-id-abc', 'user'))
        .rejects.toMatchObject({ statusCode: 404 });
    });
  });
});
