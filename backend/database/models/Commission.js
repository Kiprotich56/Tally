import { DataTypes } from 'sequelize'
import sequelize from '../connection.js'

const Commission = sequelize.define('Commission', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  employeeId: {
    type: DataTypes.UUID,
    allowNull: false
  },
  month: {
    type: DataTypes.STRING,
    allowNull: false
  },
  serviceCount: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  totalRevenue: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  commissionPercentage: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false
  },
  commissionAmount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'paid'),
    defaultValue: 'pending'
  }
}, {
  timestamps: true,
  indexes: [
    { fields: ['employeeId', 'month'] }
  ]
})

export default Commission
