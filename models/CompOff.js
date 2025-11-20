// models/CompOff.js
import mongoose from 'mongoose';

const { Schema } = mongoose;

const RoundingSchema = new Schema(
  { from: Number, to: Number, roundOffTo: Number },
  { _id: false }
);

const CannotCombineWithSchema = new Schema(
  { prefix: [String], postfix: [String] },
  { _id: false }
);

const CompOffPolicySchema = new Schema(
  {
    compOffPolicyCode: String,
    compOffPolicyTitle: String,
    generateOnWeekDay: Boolean,
    generateOnWeekOff: Boolean,
    generateOnHoliday: Boolean,
    halfDayCompOffApplicable: Boolean,
    expireCompOffAtYearEnd: Boolean,
    compOffExpiryDays: Number,
    backDateCompOffAllowed: Boolean,
    maxBackDaysAllowed: Number,
    allowDuringNoticePeriod: Boolean,
    compOffMonthlyLimit: Number,
    deductLunchBreakForCompOff: String,
    cannotCombineWith: CannotCombineWithSchema,
    compOffApplicationRequired: Boolean,
    compOffGenerationUnit: String,
    minimumMinutesToGetFullCompOff: Number,
    minimumMinutesToGetHalfCompOff: Number,
    multiplierForWeekDay: Number,
    multiplierForWeekOff: Number,
    multiplierForHoliday: Number,
    forHolidayAndWeekOffOverlap: {
      multiplierWithoutWorking: Number,
      multiplierForWorking: Number,
    },
    autoApprove: Boolean,
    daysUntilAutoApproval: Number,
    rounding: [RoundingSchema],
  },
  { _id: false }
);

const CompOffSchema = new Schema(
  {
    organizationCode: String,
    tenantCode: String,
    subsidiary: {
      subsidiaryCode: String,
      subsidiaryName: String,
    },
    location: {
      locationCode: String,
      locationName: String,
    },
    designation: {
      designationCode: String,
      designationName: String,
    },
    employeeCategory: [String],
    compOffPolicies: [CompOffPolicySchema],
  },
  { timestamps: true }
);

// Safely register / reuse model across hot reloads (Next dev)
const modelName = 'CompOff';
const CompOff = mongoose.models[modelName] || mongoose.model(modelName, CompOffSchema);

export default CompOff;
