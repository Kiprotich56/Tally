import { DataTypes } from 'sequelize'
import sequelize from '../connection.js'

const Loyalty = sequelize.define('Loyalty', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  customerId: {
    type: DataTypes.UUID,
    allowNull: false,
    unique: true
  },
  totalPoints: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  usedPoints: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  tier: {
    type: DataTypes.ENUM('bronze', 'silver', 'gold', 'platinum'),
    defaultValue: 'bronze'
  },
  lastRedemption: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  timestamps: true
})

export default Loyalty
