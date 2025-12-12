const prisma = require('../prisma');

// GET /rooms
exports.getvehicle = async (req, res) => {
  try {
    const vehicle = await prisma.vehicle.findMany();

    res.json({
      status: 'success',
      message: 'vehicle retrieved successfully',
      data: vehicle,
    });
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch vehicle' },
    });
  }
};

exports.getvehicleById = async (req, res) => {
  const vehicleId = parseInt(req.params.id, 10);

  if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid vehicle id',
    });
  }

  try {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id: vehicleId },
    });

    if (!vehicle) {
      return res.status(404).json({
        status: 'error',
        message: 'vehicle not found',
      });
    }

    res.json({
      status: 'success',
      message: 'vehicle retrieved successfully',
      data: vehicle,
    });
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to fetch vehicle' },
    });
  }
};

exports.createRoom = async (req, res) => {
  const { plateNumber, brand, model, vehicleType } = req.body;

  if (!plateNumber|| typeof capacity !== 'number') {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid request body',
      error: {
        detail: 'plateNumber is required and capacity must be a number',
      },
    });
  }

  try {
    const newvehicle = await prisma.vehicle.create({
      data: {
        plateNumber,
        building: building || null,
        capacity,
      },
    });

    res.status(201).json({
      status: 'success',
      message: 'vehicle created successfully',
      data: newVehicle,
    });
  } catch (error) {
    console.error('Error creating vehicle:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to create vehicle' },
    });
  }
};

exports.updatevehicle = async (req, res) => {
  const  vehicleId = parseInt(req.params.id, 10);
  const { plateNumber, brand, model, vehicleType } = req.body;

  if (isNaN( vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid  vehicle id',
    });
  }

  if (!plateNumber || typeof capacity !== 'number') {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid request body',
      error: {
        detail: 'plateNumber is required and capacity must be a number',
      },
    });
  }

  try {
    const updatedvehicle = await prisma.vehicle.update({
      where: { id: vehicleId },
      data: {
        plateNumber,
        building: building ?? null,
        capacity,
        isActive: typeof isActive === 'boolean' ? isActive : undefined,
      },
    });

    res.json({
      status: 'success',
      message: 'vehicle updated successfully',
      data: updatedvehicle,
    });
  } catch (error) {
    console.error('Error updating vehicle:', error);

    // Prisma error: record not found
    if (error.code === 'P2025') {
      return res.status(404).json({
        status: 'error',
        message: 'vehicle not found',
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to update vehicle' },
    });
  }
};
exports.deletevehicle = async (req, res) => {
  const vehicleId = parseInt(req.params.id, 10);

  if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid vehicle id',
    });
  }

  try {
    const deletedvehicle = await prisma.vehicle.delete({
      where: { id: vehicleId },
    });

    res.json({
      status: 'success',
      message: 'vehicle deleted successfully',
      data: deletedvehicle,
    });
  } catch (error) {
    console.error('Error deleting vehicle:', error);

    if (error.code === 'P2025') {
      return res.status(404).json({
        status: 'error',
        message: 'vehicle not found',
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to delete vehicle' },
    });
  }
};