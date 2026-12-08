
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db';

import { User } from '../models/User';
import { Admin } from '../models/Admin';
import { Provider } from '../models/Provider';
import { ParkingSite } from '../models/ParkingSite';
import { ParkingZone } from '../models/ParkingZone';
import { ParkingSlot } from '../models/ParkingSlot';
import { PricingRule } from '../models/PricingRule';
import { Staff } from '../models/Staff';
import { Vehicle } from '../models/Vehicle';
import { Booking } from '../models/Booking';

const seed = async (): Promise<void> => {
  try {
    await connectDatabase();

    console.log('Connected to database.');
    console.log('Clearing existing collections...');

    const seedCreatedAt = new Date();
    const seedTimestamps = {
      createdAt: seedCreatedAt,
      updatedAt: seedCreatedAt,
    };

    // Delete dependent records before their parent records.
    await Promise.all([
      Booking.deleteMany({}),
      Vehicle.deleteMany({}),
      Staff.deleteMany({}),
      Admin.deleteMany({}),
      PricingRule.deleteMany({}),
      ParkingSlot.deleteMany({}),
      ParkingZone.deleteMany({}),
      ParkingSite.deleteMany({}),
      Provider.deleteMany({}),
      User.deleteMany({}),
    ]);

    // --------------------------------------------------
    // 1. USERS
    // --------------------------------------------------

    const users = [
      {
        id: 'user-001',
        name: 'Vijai Srinivaas',
        phone: '9000000001',
        role: 'SUPER_ADMIN',
      },
      {
        id: 'user-002',
        name: 'Priya Sharma',
        phone: '9000000002',
        email: 'priya@v-accel.dev',
        role: 'ADMIN',
      },
      {
        id: 'user-003',
        name: 'Karthik Raj',
        phone: '9000000003',
        email: 'karthik@v-accel.dev',
        role: 'ADMIN',
      },
      {
        id: 'user-004',
        name: 'Rahul Kumar',
        phone: '9000000004',
        role: 'DRIVER',
      },
      {
        id: 'user-005',
        name: 'Sneha Devi',
        phone: '9000000005',
        role: 'DRIVER',
      },
      {
        id: 'user-006',
        name: 'Vijay Raj',
        phone: '9000000006',
        role: 'DRIVER',
      },

      // Network Partner staff
      {
        id: 'user-007',
        name: 'Arun Kumar',
        phone: '9000000007',
        email: 'arun@parking.dev',
        role: 'STAFF',
      },
      {
        id: 'user-008',
        name: 'Suresh Babu',
        phone: '9000000008',
        email: 'suresh@parking.dev',
        role: 'STAFF',
      },

      // Managed Partner staff
      {
        id: 'user-009',
        name: 'Manoj Kumar',
        phone: '9000000009',
        email: 'manoj@parking.dev',
        role: 'STAFF',
      },
      {
        id: 'user-010',
        name: 'Deepak Raj',
        phone: '9000000010',
        email: 'deepak@parking.dev',
        role: 'STAFF',
      },
      {
        id: 'user-011',
        name: 'Ajay Kumar',
        phone: '9000000011',
        email: 'ajay@parking.dev',
        role: 'STAFF',
      },
      {
        id: 'user-012',
        name: 'Ramesh Kumar',
        phone: '9000000012',
        email: 'ramesh@parking.dev',
        role: 'STAFF',
      },

      // Fully Managed V-Accel staff
      {
        id: 'user-013',
        name: 'Prakash Kumar',
        phone: '9000000013',
        email: 'prakash@v-accel.dev',
        role: 'STAFF',
      },
      {
        id: 'user-014',
        name: 'Mohan Raj',
        phone: '9000000014',
        email: 'mohan@v-accel.dev',
        role: 'STAFF',
      },
      {
        id: 'user-015',
        name: 'Ganesh Kumar',
        phone: '9000000015',
        email: 'ganesh@v-accel.dev',
        role: 'STAFF',
      },
    ] as const;

    await User.insertMany(
      users.map((user) => ({
        ...user,
        accountStatus: 'ACTIVE' as const,
        phoneVerified: true,
        emailVerified: Boolean('email' in user && user.email),
        ...seedTimestamps,
      }))
    );

    // --------------------------------------------------
    // 2. PROVIDERS
    // --------------------------------------------------

    await Provider.insertMany([
      {
        id: 'provider-1',
        name: 'Tidel Park Management',
        type: 'COMPANY',
        ownerUserId: null,
        contactName: 'Sundar R.',
        contactPhone: '9100000010',
        contactEmail: 'ops@tidelpark.dev',
        kycStatus: 'APPROVED',
        status: 'ACTIVE',
        ...seedTimestamps,
      },
      {
        id: 'provider-2',
        name: 'RMZ Millenia Owners Association',
        type: 'PROPERTY_OWNER',
        ownerUserId: null,
        contactName: 'Meena L.',
        contactPhone: '9100000011',
        contactEmail: 'admin@rmzmillenia.dev',
        kycStatus: 'APPROVED',
        status: 'ACTIVE',
        ...seedTimestamps,
      },
      {
        id: 'provider-3',
        name: 'Velachery Community Parking',
        type: 'APARTMENT',
        ownerUserId: null,
        contactName: 'Ravi K.',
        contactPhone: '9100000012',
        contactEmail: 'velachery@parking.dev',
        kycStatus: 'PENDING',
        status: 'ACTIVE',
        ...seedTimestamps,
      },
    ]);

    // --------------------------------------------------
    // 3. PARKING SITES
    // --------------------------------------------------

    await ParkingSite.insertMany([
      {
        id: 'site-1',
        name: 'Tidel Park Parking',
        address: 'Tidel Park, CSIR Road, Taramani, Chennai, Tamil Nadu',
        latitude: 12.9858,
        longitude: 80.2442,
        openingTime: '06:00',
        closingTime: '23:00',
        status: 'ACTIVE',
        description: 'Covered multi-level parking facility.',
        providerId: 'provider-1',
        area: 'Taramani',
        city: 'Chennai',
        operatingModel: 'MANAGED_PARTNER',
        vehicleTypes: ['CAR', 'SUV'],
        verificationStatus: 'APPROVED',
        submittedAt: new Date('2026-11-01T00:00:00.000Z'),
        ...seedTimestamps,
      },
      {
        id: 'site-2',
        name: 'RMZ Millenia Parking',
        address: 'RMZ Millenia, OMR, Perungudi, Chennai, Tamil Nadu',
        latitude: 12.9647,
        longitude: 80.2446,
        openingTime: '07:00',
        closingTime: '22:00',
        status: 'ACTIVE',
        description: 'Open-air parking facility.',
        providerId: 'provider-2',
        area: 'Perungudi',
        city: 'Chennai',
        operatingModel: 'NETWORK_PARTNER',
        vehicleTypes: ['CAR'],
        verificationStatus: 'APPROVED',
        submittedAt: new Date('2026-11-02T00:00:00.000Z'),
        ...seedTimestamps,
      },
      {
        id: 'site-3',
        name: 'Velachery Community Parking',
        address: 'Near Phoenix Marketcity, Velachery, Chennai, Tamil Nadu',
        latitude: 12.9756,
        longitude: 80.2191,
        openingTime: '06:00',
        closingTime: '22:00',
        status: 'INACTIVE',
        description: 'Community parking facility awaiting verification.',
        providerId: 'provider-3',
        area: 'Velachery',
        city: 'Chennai',
        operatingModel: 'NETWORK_PARTNER',
        vehicleTypes: ['CAR', 'TWO_WHEELER'],
        verificationStatus: 'PENDING',
        submittedAt: new Date('2026-11-20T00:00:00.000Z'),
        ...seedTimestamps,
      },
      {
        id: 'site-4',
        name: 'Taramani Office Parking',
        address: 'Off OMR, Taramani, Chennai, Tamil Nadu',
        latitude: 12.9887,
        longitude: 80.2412,
        openingTime: '07:00',
        closingTime: '21:00',
        status: 'INACTIVE',
        description: 'Fully managed site awaiting approval.',
        providerId: 'provider-3',
        area: 'Taramani',
        city: 'Chennai',
        operatingModel: 'FULLY_MANAGED',
        vehicleTypes: ['CAR'],
        verificationStatus: 'UNDER_REVIEW',
        submittedAt: new Date('2026-11-22T00:00:00.000Z'),
        ...seedTimestamps,
      },
    ]);

    // --------------------------------------------------
    // 4. PARKING ZONES
    // --------------------------------------------------

    await ParkingZone.insertMany([
      {
        id: 'zone-1',
        siteId: 'site-1',
        name: 'Zone A - Cars',
        vehicleType: 'CAR',
        ...seedTimestamps,
      },
      {
        id: 'zone-2',
        siteId: 'site-1',
        name: 'Zone B - Two Wheelers',
        vehicleType: 'TWO_WHEELER',
        ...seedTimestamps,
      },
      {
        id: 'zone-3',
        siteId: 'site-2',
        name: 'Zone A - Cars',
        vehicleType: 'CAR',
        ...seedTimestamps,
      },
    ]);

    // --------------------------------------------------
    // 5. PARKING SLOTS
    // --------------------------------------------------

    await ParkingSlot.insertMany([
      {
        id: 'slot-1',
        siteId: 'site-1',
        zoneId: 'zone-1',
        code: 'A01',
        vehicleType: 'CAR',
        status: 'AVAILABLE',
        ...seedTimestamps,
      },
      {
        id: 'slot-2',
        siteId: 'site-1',
        zoneId: 'zone-1',
        code: 'A02',
        vehicleType: 'CAR',
        status: 'AVAILABLE',
        ...seedTimestamps,
      },
      {
        id: 'slot-3',
        siteId: 'site-1',
        zoneId: 'zone-1',
        code: 'A03',
        vehicleType: 'CAR',
        status: 'OCCUPIED',
        ...seedTimestamps,
      },
      {
        id: 'slot-4',
        siteId: 'site-1',
        zoneId: 'zone-2',
        code: 'B01',
        vehicleType: 'TWO_WHEELER',
        status: 'AVAILABLE',
        ...seedTimestamps,
      },
      {
        id: 'slot-5',
        siteId: 'site-2',
        zoneId: 'zone-3',
        code: 'A01',
        vehicleType: 'CAR',
        status: 'AVAILABLE',
        ...seedTimestamps,
      },
      {
        id: 'slot-6',
        siteId: 'site-2',
        zoneId: 'zone-3',
        code: 'A02',
        vehicleType: 'CAR',
        status: 'MAINTENANCE',
        ...seedTimestamps,
      },
    ]);

    // --------------------------------------------------
    // 6. PRICING RULES
    // --------------------------------------------------

    await PricingRule.insertMany([
      {
        id: 'pr-1',
        siteId: 'site-1',
        vehicleType: 'CAR',
        timeBand: 'FULL_DAY',
        dayType: 'WEEKDAY',
        hourlyRate: 30,
        dailyRate: 180,
        monthlyRate: 3000,
        status: 'ACTIVE',
        ...seedTimestamps,
      },
      {
        id: 'pr-2',
        siteId: 'site-1',
        vehicleType: 'SUV',
        timeBand: 'FULL_DAY',
        dayType: 'WEEKDAY',
        hourlyRate: 40,
        dailyRate: 220,
        monthlyRate: 3800,
        status: 'ACTIVE',
        ...seedTimestamps,
      },
      {
        id: 'pr-3',
        siteId: 'site-2',
        vehicleType: 'CAR',
        timeBand: 'FULL_DAY',
        dayType: 'WEEKDAY',
        hourlyRate: 40,
        dailyRate: 250,
        monthlyRate: 4000,
        status: 'ACTIVE',
        ...seedTimestamps,
      },
    ]);

    // --------------------------------------------------
    // 7. ADMINS
    // --------------------------------------------------

    await Admin.insertMany([
      {
        id: 'admin-1',
        userId: 'user-002',
        name: 'Priya Sharma',
        phone: '9000000002',
        email: 'priya@v-accel.dev',
        assignedAreas: ['Taramani', 'Perungudi'],
        assignedSiteIds: ['site-1', 'site-2'],
        permissions: [
          'VIEW_SITES',
          'MANAGE_SITES',
          'VIEW_PROVIDERS',
          'MANAGE_BOOKINGS',
          'VIEW_REPORTS',
        ],
        status: 'ACTIVE',
        ...seedTimestamps,
      },
      {
        id: 'admin-2',
        userId: 'user-003',
        name: 'Karthik Raj',
        phone: '9000000003',
        email: 'karthik@v-accel.dev',
        assignedAreas: ['Velachery'],
        assignedSiteIds: ['site-3'],
        permissions: [
          'VIEW_SITES',
          'MANAGE_SITES',
          'VIEW_PROVIDERS',
          'MANAGE_BOOKINGS',
          'VIEW_REPORTS',
        ],
        status: 'ACTIVE',
        ...seedTimestamps,
      },
    ]);

    // --------------------------------------------------
    // 8. STAFF
    // --------------------------------------------------

    await Staff.insertMany([
      // Network Partner: 2 provider employees
      {
        id: 'staff-001',
        userId: 'user-007',
        providerId: 'provider-2',
        assignedSiteIds: ['site-2'],
        employmentType: 'PROVIDER_EMPLOYEE',
        designation: 'PARKING_ATTENDANT',
        permissions: [
          'VIEW_BOOKINGS',
          'VIEW_SLOTS',
          'MANAGE_SLOTS',
          'CREATE_OFFLINE_BOOKING',
        ],
        shift: 'MORNING',
        status: 'ACTIVE',
        joinedAt: seedCreatedAt,
        ...seedTimestamps,
      },
      {
        id: 'staff-002',
        userId: 'user-008',
        providerId: 'provider-2',
        assignedSiteIds: ['site-2'],
        employmentType: 'PROVIDER_EMPLOYEE',
        designation: 'PARKING_ATTENDANT',
        permissions: [
          'VIEW_BOOKINGS',
          'VIEW_SLOTS',
          'MANAGE_SLOTS',
          'CREATE_OFFLINE_BOOKING',
        ],
        shift: 'EVENING',
        status: 'ACTIVE',
        joinedAt: seedCreatedAt,
        ...seedTimestamps,
      },

      // Managed Partner: 4 provider employees
      {
        id: 'staff-003',
        userId: 'user-009',
        providerId: 'provider-1',
        assignedSiteIds: ['site-1'],
        employmentType: 'PROVIDER_EMPLOYEE',
        designation: 'PARKING_ATTENDANT',
        permissions: [
          'VIEW_BOOKINGS',
          'VIEW_SLOTS',
          'MANAGE_SLOTS',
          'CREATE_OFFLINE_BOOKING',
        ],
        shift: 'MORNING',
        status: 'ACTIVE',
        joinedAt: seedCreatedAt,
        ...seedTimestamps,
      },
      {
        id: 'staff-004',
        userId: 'user-010',
        providerId: 'provider-1',
        assignedSiteIds: ['site-1'],
        employmentType: 'PROVIDER_EMPLOYEE',
        designation: 'PARKING_ATTENDANT',
        permissions: [
          'VIEW_BOOKINGS',
          'VIEW_SLOTS',
          'MANAGE_SLOTS',
          'CREATE_OFFLINE_BOOKING',
        ],
        shift: 'AFTERNOON',
        status: 'ACTIVE',
        joinedAt: seedCreatedAt,
        ...seedTimestamps,
      },
      {
        id: 'staff-005',
        userId: 'user-011',
        providerId: 'provider-1',
        assignedSiteIds: ['site-1'],
        employmentType: 'PROVIDER_EMPLOYEE',
        designation: 'PARKING_ATTENDANT',
        permissions: [
          'VIEW_BOOKINGS',
          'VIEW_SLOTS',
          'MANAGE_SLOTS',
          'CREATE_OFFLINE_BOOKING',
        ],
        shift: 'EVENING',
        status: 'ACTIVE',
        joinedAt: seedCreatedAt,
        ...seedTimestamps,
      },
      {
        id: 'staff-006',
        userId: 'user-012',
        providerId: 'provider-1',
        assignedSiteIds: ['site-1'],
        employmentType: 'PROVIDER_EMPLOYEE',
        designation: 'SITE_SUPERVISOR',
        permissions: [
          'VIEW_BOOKINGS',
          'VIEW_SLOTS',
          'MANAGE_SLOTS',
          'CREATE_OFFLINE_BOOKING',
        ],
        shift: 'ROTATIONAL',
        status: 'ACTIVE',
        joinedAt: seedCreatedAt,
        ...seedTimestamps,
      },

      // Fully Managed: V-Accel employees
      {
        id: 'staff-007',
        userId: 'user-013',
        providerId: null,
        assignedSiteIds: ['site-4'],
        employmentType: 'V_ACCEL_EMPLOYEE',
        designation: 'PARKING_ATTENDANT',
        permissions: [
          'VIEW_BOOKINGS',
          'VIEW_SLOTS',
          'MANAGE_SLOTS',
          'CREATE_OFFLINE_BOOKING',
        ],
        shift: 'MORNING',
        status: 'ACTIVE',
        joinedAt: seedCreatedAt,
        ...seedTimestamps,
      },
      {
        id: 'staff-008',
        userId: 'user-014',
        providerId: null,
        assignedSiteIds: ['site-4'],
        employmentType: 'V_ACCEL_EMPLOYEE',
        designation: 'PARKING_ATTENDANT',
        permissions: [
          'VIEW_BOOKINGS',
          'VIEW_SLOTS',
          'MANAGE_SLOTS',
          'CREATE_OFFLINE_BOOKING',
        ],
        shift: 'EVENING',
        status: 'ACTIVE',
        joinedAt: seedCreatedAt,
        ...seedTimestamps,
      },
      {
        id: 'staff-009',
        userId: 'user-015',
        providerId: null,
        assignedSiteIds: ['site-4'],
        employmentType: 'V_ACCEL_EMPLOYEE',
        designation: 'SITE_SUPERVISOR',
        permissions: [
          'VIEW_BOOKINGS',
          'VIEW_SLOTS',
          'MANAGE_SLOTS',
          'CREATE_OFFLINE_BOOKING',
        ],
        shift: 'ROTATIONAL',
        status: 'ACTIVE',
        joinedAt: seedCreatedAt,
        ...seedTimestamps,
      },
    ]);

    // --------------------------------------------------
    // 9. VEHICLES
    // --------------------------------------------------

    await Vehicle.insertMany([
      {
        id: 'vehicle-001',
        userId: 'user-004',
        vehicleNumber: 'TN01AB1234',
        vehicleType: 'CAR',
        brand: 'Hyundai',
        model: 'i20',
        color: 'White',
        status: 'ACTIVE',
        ...seedTimestamps,
      },
      {
        id: 'vehicle-002',
        userId: 'user-005',
        vehicleNumber: 'TN09CD5678',
        vehicleType: 'TWO_WHEELER',
        brand: 'Honda',
        model: 'Activa',
        color: 'Black',
        status: 'ACTIVE',
        ...seedTimestamps,
      },
      {
        id: 'vehicle-003',
        userId: 'user-006',
        vehicleNumber: 'TN10EF9012',
        vehicleType: 'SUV',
        brand: 'Kia',
        model: 'Seltos',
        color: 'Grey',
        status: 'ACTIVE',
        ...seedTimestamps,
      },
    ]);

    // --------------------------------------------------
    // 10. BOOKINGS
    // --------------------------------------------------

    // Tomorrow, using the server's local timezone.
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const bookingStart1 = new Date(tomorrow);
    bookingStart1.setHours(9, 0, 0, 0);

    const bookingEnd1 = new Date(tomorrow);
    bookingEnd1.setHours(11, 0, 0, 0);

    const bookingStart2 = new Date(tomorrow);
    bookingStart2.setHours(12, 0, 0, 0);

    const bookingEnd2 = new Date(tomorrow);
    bookingEnd2.setHours(14, 0, 0, 0);

    await Booking.insertMany([
      // Online booking: registered driver and vehicle
      {
        id: 'booking-001',
        userId: 'user-004',
        vehicleId: 'vehicle-001',
        siteId: 'site-1',
        slotId: 'slot-1',
        vehicleNumber: 'TN01AB1234',
        vehicleType: 'CAR',
        bookingSource: 'ONLINE',
        createdBy: 'user-004',
        startTime: bookingStart1,
        endTime: bookingEnd1,
        status: 'CONFIRMED',
        paymentStatus: 'PAID',
        totalAmount: 60,
        notes: 'Online booking created by driver.',
        ...seedTimestamps,
      },

      // Offline booking: walk-in two-wheeler.
      // slot-4 is a TWO_WHEELER slot in zone-2.
      {
        id: 'booking-002',
        userId: null,
        vehicleId: null,
        siteId: 'site-1',
        slotId: 'slot-4',
        vehicleNumber: 'TN09CD5678',
        vehicleType: 'TWO_WHEELER',
        bookingSource: 'OFFLINE',
        createdBy: 'staff-003',
        startTime: bookingStart2,
        endTime: bookingEnd2,
        status: 'CONFIRMED',
        paymentStatus: 'PAID',
        totalAmount: 30,
        notes: 'Walk-in booking created by parking staff.',
        ...seedTimestamps,
      },
    ]);

    // --------------------------------------------------
    // 11. SEED SUMMARY
    // --------------------------------------------------

    console.log('\n======================================');
    console.log('       SEED COMPLETED SUCCESSFULLY');
    console.log('======================================');
    console.log('Users:          15');
    console.log('Providers:       3');
    console.log('Parking Sites:   4');
    console.log('Parking Zones:   3');
    console.log('Parking Slots:   6');
    console.log('Pricing Rules:   3');
    console.log('Admins:          2');
    console.log('Staff:           9');
    console.log('Vehicles:        3');
    console.log('Bookings:        2');
    console.log('======================================\n');
  } catch (error) {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

void seed();
