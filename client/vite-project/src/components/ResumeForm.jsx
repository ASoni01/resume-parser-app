import { Formik, Form, Field } from 'formik';

const ResumeForm = ({ initialValues }) => {
  console.log("in",initialValues)
  return (
    <Formik
      enableReinitialize
      initialValues={{
        name: initialValues?.name || '',
        email: initialValues?.email || '',
        phone: initialValues?.phone || '',
        location: initialValues?.location || '',
        linkedin: initialValues?.linkedin || '',
        github: initialValues?.github || '',
        skills: initialValues?.skills?.join(', ') || '',
      }}
      onSubmit={(values) => {
        console.log(values);

        alert('Form Submitted');
      }}
    >
      <Form className="bg-white p-6 rounded-2xl shadow mt-6 space-y-4">
        <div>
          <label>Name</label>

          <Field
            name="name"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label>Email</label>

          <Field
            name="email"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label>Phone</label>

          <Field
            name="phone"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label>Location</label>

          <Field
            name="location"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label>LinkedIn</label>

          <Field
            name="linkedin"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label>GitHub</label>

          <Field
            name="github"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label>Skills</label>

          <Field
            name="skills"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Save
        </button>
      </Form>
    </Formik>
  );
};

export default ResumeForm;