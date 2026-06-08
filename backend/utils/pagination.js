import AppError from './AppError.js';

export const paginate = (model) => {
  return async (page, limit, query) => {
    const pageNumber = Math.max(Number(page) || 1, 1);
    const limitNumber = Math.max(Number(limit) || 10, 1);

    const filter = query
      ? {
          $or: [
            { name: { $regex: query, $options: 'i' } },
            { email: { $regex: query, $options: 'i' } },
          ],
        }
      : {};

    try {
      const [results, total] = await Promise.all([
          model.find(filter)
          .skip((pageNumber - 1) * limitNumber)
          .limit(limitNumber),
        model.countDocuments(filter),
      ]);

      return {
        status: 200,
        data: {
            results,
            page: pageNumber,
            limit: limitNumber,
            total,
            totalPages: Math.ceil(total / limitNumber),
            hasNextPage: pageNumber < Math.ceil(total / limitNumber),
            hasPreviousPage: pageNumber > 1,
        },
        message: 'Users retrieved successfully',
      };
    } catch (error) {
      throw new AppError(500, 'Unable to load users');
    }
  };
};
