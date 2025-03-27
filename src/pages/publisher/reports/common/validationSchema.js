import * as Yup from "yup";


export const dailyReportValidationSchema = Yup.object().shape({
  tab: Yup.string().required(),
  start_date: Yup.date()
    .required("Start date is required")
    .typeError("Invalid start date"),
  end_date: Yup.date()
    .required("End date is required")
    .typeError("Invalid end date")
    .test(
      "is-greater",
      "End date must be greater or equal to start date",
      function (value) {
        const { start_date } = this.parent;
        return value && start_date && new Date(value) >= new Date(start_date);
      }
    ),
});

export const conversionReportValidationSchema = Yup.object().shape({
  tab: Yup.string().required(),
  start_date: Yup.date()
    .required("Start date is required")
    .typeError("Invalid start date"),
  end_date: Yup.date()
    .required("End date is required")
    .typeError("Invalid end date")
    .test(
      "is-greater",
      "End date must be greater or equal to start date",
      function (value) {
        const { start_date } = this.parent;
        return value && start_date && new Date(value) >= new Date(start_date);
      }
    ),
});
export const adConversionReportValidationSchema = Yup.object().shape({
  tab: Yup.string().required(),
  start_date: Yup.date()
    .required("Start date is required")
    .typeError("Invalid start date"),
  end_date: Yup.date()
    .required("End date is required")
    .typeError("Invalid end date")
    .test(
      "is-greater",
      "End date must be greater or equal to start date",
      function (value) {
        const { start_date } = this.parent;
        return value && start_date && new Date(value) >= new Date(start_date);
      }
    ),
});

export const reversalReportValidationSchema = Yup.object().shape({
  tab: Yup.string().required(),
  start_date: Yup.date()
    .required("Start date is required")
    .typeError("Invalid start date"),
  end_date: Yup.date()
    .required("End date is required")
    .typeError("Invalid end date")
    .test(
      "is-greater",
      "End date must be greater or equal to start date",
      function (value) {
        const { start_date } = this.parent;
        return value && start_date && new Date(value) >= new Date(start_date);
      }
    ),
});
export const postbackReportValidationSchema = Yup.object().shape({
  tab: Yup.string().required(),
  start_date: Yup.date()
    .required("Start date is required")
    .typeError("Invalid start date"),
  end_date: Yup.date()
    .required("End date is required")
    .typeError("Invalid end date")
    .test(
      "is-greater",
      "End date must be greater or equal to start date",
      function (value) {
        const { start_date } = this.parent;
        return value && start_date && new Date(value) >= new Date(start_date);
      }
    ),
});

export const clickReportValidationSchema = Yup.object().shape({
  tab: Yup.string().required(),
  start_date: Yup.date()
    .typeError("Invalid start date"),
  end_date: Yup.date()
    .typeError("Invalid end date")
    .test(
      "is-greater",
      "End date must be greater or equal to start date",
      function (value) {
        const { start_date } = this.parent;
        return value && start_date && new Date(value) >= new Date(start_date);
      }
    ),
});
