import { connectDatabase } from '../config/db';
import mongoose from 'mongoose';
import { User } from '../models/User';
import { Admin } from '../models/Admin';
import { Provider } from '../models/Provider';
import { ParkingSite } from '../models/ParkingSite';
import { ParkingZone } from '../models/ParkingZone';
import { ParkingSlot } from '../models/ParkingSlot';
import { PricingRule } from '../models/PricingRule';

async function seed() {
  await connectDatabase();
  await Promise.all([
    User.deleteMany({}), Admin.deleteMany({}), Provider.deleteMany({}),
    ParkingSite.deleteMany({}), ParkingZone.deleteMany({}),
    ParkingSlot.deleteMany({}), PricingRule.deleteMany({}),
  ]);

  await User.insertMany([
    { id: 'user-001', name: 'VijaiSrinivaas', phone: '9000000001', role: 'SUPER_ADMIN', createdAt: new Date('2026-01-01T00:00:00.000Z') },
    { id: 'user-002', name: 'Priya Sharma', phone: '9000000002', role: 'ADMIN', createdAt: new Date('2026-01-01T00:00:00.000Z') },
    { id: 'user-003', name: 'Karthik Raj', phone: '9000000003', role: 'ADMIN', createdAt: new Date('2026-01-01T00:00:00.000Z') },
    { id: 'user-004', name: 'Rahul Kumar', phone: '9000000004', role: 'DRIVER', createdAt: new Date('2026-01-01T00:00:00.000Z') },
    { id: 'user-005', name: 'Sneha Devi', phone: '9000000005', role: 'DRIVER', createdAt: new Date('2026-01-01T00:00:00.000Z') },
    { id: 'user-006', name: 'Vijay Raj', phone: '9000000006', role: 'DRIVER', createdAt: new Date('2026-01-01T00:00:00.000Z') },
  ]);
  await Provider.insertMany([
    { id: 'provider-1', name: 'Tidel Park Management', type: 'COMPANY', contactName: 'Sundar R.', contactPhone: '9100000010', contactEmail: 'ops@tidelpark.dev', kycStatus: 'APPROVED', createdAt: new Date('2026-01-10T00:00:00.000Z') },
    { id: 'provider-2', name: 'RMZ Millenia Owners Assoc.', type: 'PROPERTY_OWNER', contactName: 'Meena L.', contactPhone: '9100000011', contactEmail: 'admin@rmzmillenia.dev', kycStatus: 'APPROVED', createdAt: new Date('2026-02-01T00:00:00.000Z') },
    { id: 'provider-3', name: 'Velachery Community Parking', type: 'APARTMENT', contactName: 'Ravi K.', contactPhone: '9100000012', kycStatus: 'PENDING', createdAt: new Date('2026-11-20T00:00:00.000Z') },
  ]);
  await ParkingSite.insertMany([
    { id: 'site-1', name: 'Tidel Park Parking', address: 'Tidel Park, CSIR Road, Taramani', latitude: 12.9858, longitude: 80.2442, openingTime: '06:00', closingTime: '23:00', status: 'ACTIVE', description: 'Covered multi-level parking.', providerId: 'provider-1', area: 'Taramani', city: 'Chennai', operatingModel: 'MANAGED_PARTNER', vehicleTypes: ['CAR', 'SUV'], verificationStatus: 'APPROVED', createdAt: new Date('2026-03-01T00:00:00Z'), updatedAt: new Date('2026-03-01T00:00:00Z') },
    { id: 'site-2', name: 'RMZ Millenia Parking', address: 'RMZ Millenia, OMR, Perungudi', latitude: 12.9647, longitude: 80.2446, openingTime: '07:00', closingTime: '22:00', status: 'ACTIVE', description: 'Open-air parking.', providerId: 'provider-2', area: 'Perungudi', city: 'Chennai', operatingModel: 'NETWORK_PARTNER', vehicleTypes: ['CAR'], verificationStatus: 'APPROVED', createdAt: new Date('2026-04-01T00:00:00Z'), updatedAt: new Date('2026-04-01T00:00:00Z') },
    { id: 'site-3', name: 'Velachery Community Parking', address: 'Near Phoenix Mall, Velachery', latitude: 12.9756, longitude: 80.2191, openingTime: '06:00', closingTime: '22:00', status: 'INACTIVE', description: 'Community parking, pending verification.', providerId: 'provider-3', area: 'Velachery', city: 'Chennai', operatingModel: 'NETWORK_PARTNER', vehicleTypes: ['CAR', 'TWO_WHEELER'], verificationStatus: 'PENDING', submittedAt: new Date('2026-11-20T00:00:00Z'), createdAt: new Date('2026-11-20T00:00:00Z'), updatedAt: new Date('2026-11-20T00:00:00Z') },
    { id: 'site-4', name: 'Taramani Office Parking', address: 'Off OMR, Taramani', latitude: 12.9887, longitude: 80.2412, openingTime: '07:00', closingTime: '21:00', status: 'INACTIVE', description: 'Under review — new site.', providerId: 'provider-3', area: 'Taramani', city: 'Chennai', operatingModel: 'FULLY_MANAGED', vehicleTypes: ['CAR'], verificationStatus: 'UNDER_REVIEW', submittedAt: new Date('2026-11-22T00:00:00Z'), createdAt: new Date('2026-11-22T00:00:00Z'), updatedAt: new Date('2026-11-22T00:00:00Z') },
  ]);
  await ParkingZone.insertMany([
    { id: 'zone-1', siteId: 'site-1', name: 'Zone A', vehicleType: 'CAR' },
    { id: 'zone-2', siteId: 'site-1', name: 'Zone B', vehicleType: 'TWO_WHEELER' },
  ]);
  await ParkingSlot.insertMany([
    { id: 'slot-1', siteId: 'site-1', zoneId: 'zone-1', code: 'A01', vehicleType: 'CAR', status: 'AVAILABLE', createdAt: new Date('2026-03-01T00:00:00Z'), updatedAt: new Date('2026-03-01T00:00:00Z') },
    { id: 'slot-2', siteId: 'site-1', zoneId: 'zone-1', code: 'A02', vehicleType: 'CAR', status: 'AVAILABLE', createdAt: new Date('2026-03-01T00:00:00Z'), updatedAt: new Date('2026-03-01T00:00:00Z') },
    { id: 'slot-3', siteId: 'site-1', zoneId: 'zone-1', code: 'A03', vehicleType: 'CAR', status: 'OCCUPIED', createdAt: new Date('2026-03-01T00:00:00Z'), updatedAt: new Date('2026-03-01T00:00:00Z') },
    { id: 'slot-4', siteId: 'site-1', zoneId: 'zone-2', code: 'B01', vehicleType: 'TWO_WHEELER', status: 'AVAILABLE', createdAt: new Date('2026-03-01T00:00:00Z'), updatedAt: new Date('2026-03-01T00:00:00Z') },
    { id: 'slot-5', siteId: 'site-2', zoneId: 'zone-1', code: 'A01', vehicleType: 'CAR', status: 'AVAILABLE', createdAt: new Date('2026-04-01T00:00:00Z'), updatedAt: new Date('2026-04-01T00:00:00Z') },
    { id: 'slot-6', siteId: 'site-2', zoneId: 'zone-1', code: 'A02', vehicleType: 'CAR', status: 'MAINTENANCE', createdAt: new Date('2026-04-01T00:00:00Z'), updatedAt: new Date('2026-04-01T00:00:00Z') },
  ]);
  await PricingRule.insertMany([
    { id: 'pr-1', siteId: 'site-1', vehicleType: 'CAR', timeBand: 'FULL_DAY', dayType: 'WEEKDAY', hourlyRate: 30, dailyRate: 180, monthlyRate: 3000, status: 'ACTIVE', createdAt: new Date('2026-03-01T00:00:00Z'), updatedAt: new Date('2026-03-01T00:00:00Z') },
    { id: 'pr-2', siteId: 'site-1', vehicleType: 'SUV', timeBand: 'FULL_DAY', dayType: 'WEEKDAY', hourlyRate: 40, dailyRate: 220, monthlyRate: 3800, status: 'ACTIVE', createdAt: new Date('2026-03-01T00:00:00Z'), updatedAt: new Date('2026-03-01T00:00:00Z') },
    { id: 'pr-3', siteId: 'site-2', vehicleType: 'CAR', timeBand: 'FULL_DAY', dayType: 'WEEKDAY', hourlyRate: 40, dailyRate: 250, monthlyRate: 4000, status: 'ACTIVE', createdAt: new Date('2026-04-01T00:00:00Z'), updatedAt: new Date('2026-04-01T00:00:00Z') },
  ]);
  await Admin.insertMany([
    { id: 'admin-1', userId: 'user-002', name: 'Priya Sharma', phone: '9000000002', email: 'priya@v-accel.dev', status: 'ACTIVE', assignedAreas: ['Taramani', 'Perungudi'], assignedSiteIds: ['site-1', 'site-2'], createdAt: new Date('2026-01-05T00:00:00Z') },
    { id: 'admin-2', userId: 'user-003', name: 'Karthik Raj', phone: '9000000003', email: 'karthik@v-accel.dev', status: 'ACTIVE', assignedAreas: ['Velachery'], assignedSiteIds: ['site-3'], createdAt: new Date('2026-01-15T00:00:00Z') },
  ]);

  console.log('Seed complete');
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
