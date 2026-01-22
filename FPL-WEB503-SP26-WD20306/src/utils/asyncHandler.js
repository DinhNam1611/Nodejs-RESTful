export const asyncHandler = (fn) => {
  return async (req, res, next) => {
    try {
      const result = await fn(req, res, next);
      return res.json(result);
    } catch (error) {
      return res.status(500).json({
        message: "Loi khi tao san pham",
        error: error.message,
      });
    }
  };
};
