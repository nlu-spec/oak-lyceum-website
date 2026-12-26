import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm, type FieldValues, type UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload } from 'lucide-react';
import { grades } from '../../lib/content';
import { submitForm, type FormKind, type Result } from '../../lib/submit';

const req = (label: string) => z.string().trim().min(1, `Enter ${label}`);
const phone = z.string().trim().refine((v) => /^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')), 'Enter a valid 10-digit mobile number');
const email = z.string().trim().pipe(z.email('Enter a valid email address'));

type F = { name: string; label: string; type?: string; options?: string[]; wide?: boolean; auto?: string; optional?: boolean };

function Fields({ fields, form }: { fields: F[]; form: UseFormReturn<FieldValues> }) {
  const { register, formState: { errors } } = form;
  return <>{fields.map((f) => {
    const err = errors[f.name]?.message as string | undefined;
    const common = { id: f.name, className: 'field', 'aria-invalid': !!err, 'aria-describedby': err ? `${f.name}-e` : undefined, ...register(f.name) };
    return (
      <div key={f.name} className={f.wide ? 'md:col-span-2' : ''}>
        <label htmlFor={f.name} className="label">{f.label}{!f.optional && ' *'}</label>
        {f.options ? <select {...common}><option value="">Select…</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
          : f.type === 'area' ? <textarea rows={3} {...common} />
          : <input type={f.type ?? 'text'} autoComplete={f.auto} {...common} />}
        {err && <p id={`${f.name}-e`} role="alert" className="mt-1 text-sm font-semibold text-terra-deep">{err}</p>}
      </div>
    );
  })}</>;
}

function Status({ result, error, kind }: { result?: Result; error?: string; kind: FormKind }) {
  return (
    <div aria-live="polite" className="md:col-span-2">
      {error && <p className="border-l-4 border-terra bg-white p-4">We could not send this: {error}. Please call or email the school.</p>}
      {result?.status === 'sent' && <p className="border-l-4 border-navy bg-white p-4">Thank you. Your details have been sent.</p>}
      {result?.status === 'unconfigured' && (
        <div className="border-l-4 border-terra bg-white p-4">
          <p className="font-bold">Not sent yet.</p>
          <p className="mt-1 text-sm">Online submission is not connected on this website. Send your details from your own email app{kind === 'career' ? ' and attach your CV there' : ''}, or call the school.</p>
          <a href={result.mailto} className="btn btn-terra mt-3">Open email draft</a>
        </div>
      )}
    </div>
  );
}

function useSubmit(kind: FormKind) {
  const [result, setResult] = useState<Result>();
  const [error, setError] = useState<string>();
  const send = async (data: FieldValues) => {
    setError(undefined); setResult(undefined);
    try { setResult(await submitForm(kind, data)); } catch (e) { setError((e as Error).message); }
  };
  return { result, error, send };
}

const admissionSchema = z.object({
  studentFirstName: req('the student’s first name'), grade: req('the grade'),
  dob: req('the date of birth').refine((v) => { const age = (Date.now() - +new Date(v)) / 31557600000; return age > 1.5 && age < 20; }, 'Check the date of birth'),
  gender: req('the gender'), fatherName: req('the father’s name'), motherName: req('the mother’s name'),
  email, phone, address: req('your address'), details: z.string().max(1000, 'Keep this under 1000 characters'),
  terms: z.boolean().refine((v) => v, 'Please accept the terms to continue'),
});

export function AdmissionForm() {
  const form = useForm<FieldValues>({ resolver: zodResolver(admissionSchema as unknown as z.ZodType<FieldValues, FieldValues>), defaultValues: { details: '', terms: false } });
  const s = useSubmit('admission');
  const fields: F[] = [
    { name: 'studentFirstName', label: 'Student first name' }, { name: 'grade', label: 'Applying grade', options: grades },
    { name: 'dob', label: 'Date of birth', type: 'date' }, { name: 'gender', label: 'Gender', options: ['Female', 'Male', 'Prefer not to say'] },
    { name: 'fatherName', label: 'Father’s name' }, { name: 'motherName', label: 'Mother’s name' },
    { name: 'email', label: 'Email', type: 'email', auto: 'email' }, { name: 'phone', label: 'Phone', type: 'tel', auto: 'tel' },
    { name: 'address', label: 'Residential address', type: 'area', wide: true }, { name: 'details', label: 'Additional details', type: 'area', wide: true, optional: true },
  ];
  const err = form.formState.errors.terms?.message as string | undefined;
  return (
    <form onSubmit={form.handleSubmit(s.send)} noValidate className="grid gap-8 md:grid-cols-2">
      <Fields fields={fields} form={form} />
      <div className="md:col-span-2">
        <label className="flex items-start gap-3"><input type="checkbox" {...form.register('terms')} className="mt-1 size-5 accent-terra-deep" />
          <span className="text-sm">I accept the terms: the school may contact me about this enquiry, and the details I give are accurate. See the <Link to="/privacy" className="underline">privacy policy</Link>. *</span></label>
        {err && <p role="alert" className="mt-1 text-sm font-semibold text-terra-deep">{err}</p>}
      </div>
      <div className="md:col-span-2"><button className="btn btn-terra" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting ? 'Sending…' : 'Send enquiry'}</button></div>
      <Status kind="admission" result={s.result} error={s.error} />
    </form>
  );
}

const contactSchema = z.object({ name: req('your name'), email, phone, subject: req('a subject'), message: req('your message').max(1500, 'Keep this under 1500 characters') });
export function ContactForm() {
  const form = useForm<FieldValues>({ resolver: zodResolver(contactSchema as unknown as z.ZodType<FieldValues, FieldValues>) });
  const s = useSubmit('contact');
  return (
    <form onSubmit={form.handleSubmit(s.send)} noValidate className="grid gap-8 md:grid-cols-2">
      <Fields form={form} fields={[
        { name: 'name', label: 'Your name', auto: 'name' }, { name: 'phone', label: 'Phone', type: 'tel', auto: 'tel' },
        { name: 'email', label: 'Email', type: 'email', auto: 'email' }, { name: 'subject', label: 'Subject', options: ['Campus visit', 'Admissions', 'Transport', 'Food', 'Other'] },
        { name: 'message', label: 'Message', type: 'area', wide: true },
      ]} />
      <div className="md:col-span-2"><button className="btn btn-terra" disabled={form.formState.isSubmitting}>Send message</button></div>
      <Status kind="contact" result={s.result} error={s.error} />
    </form>
  );
}

const MAX = 5 * 1024 * 1024;
const careerSchema = z.object({
  fullName: req('your full name'), mobile: phone, email, qualification: req('your highest qualification'),
  designation: req('your current designation'), organisation: req('your current organisation'),
  experience: req('your years of experience').refine((v) => Number(v) >= 0 && Number(v) <= 60, 'Enter a number from 0 to 60'),
  position: req('the position'),
  cv: z.custom<File>((f) => f instanceof File, 'Upload your CV')
    .refine((f) => !f || /\.(pdf|doc|docx)$/i.test(f.name), 'Use a PDF, DOC or DOCX file')
    .refine((f) => !f || f.size <= MAX, 'The file must be 5 MB or smaller'),
});
export function CareerForm() {
  const form = useForm<FieldValues>({ resolver: zodResolver(careerSchema as unknown as z.ZodType<FieldValues, FieldValues>) });
  const s = useSubmit('career');
  const cv = form.watch('cv') as File | undefined;
  const err = form.formState.errors.cv?.message as string | undefined;
  return (
    <form onSubmit={form.handleSubmit(s.send)} noValidate className="grid gap-8 md:grid-cols-2">
      <Fields form={form} fields={[
        { name: 'fullName', label: 'Full name', auto: 'name' }, { name: 'mobile', label: 'Mobile number', type: 'tel', auto: 'tel' },
        { name: 'email', label: 'Email', type: 'email', auto: 'email' }, { name: 'qualification', label: 'Highest qualification' },
        { name: 'designation', label: 'Current designation' }, { name: 'organisation', label: 'Current organisation' },
        { name: 'experience', label: 'Years of experience', type: 'number' }, { name: 'position', label: 'Position applying for' },
      ]} />
      <div className="md:col-span-2">
        <span className="label">Upload CV *</span>
        <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-navy/50 bg-white p-5 text-center focus-within:outline-2 focus-within:outline-terra">
          <Upload aria-hidden />
          <span className="break-all font-semibold">{cv ? cv.name : 'Choose a file'}</span>
          <span className="text-sm">PDF, DOC or DOCX, up to 5 MB</span>
          <input type="file" accept=".pdf,.doc,.docx" className="sr-only" aria-label="Upload CV"
            onChange={(e) => form.setValue('cv', e.target.files?.[0], { shouldValidate: true })} />
        </label>
        {err && <p role="alert" className="mt-1 text-sm font-semibold text-terra-deep">{err}</p>}
      </div>
      <div className="md:col-span-2"><button className="btn btn-terra" disabled={form.formState.isSubmitting}>Submit application</button></div>
      <Status kind="career" result={s.result} error={s.error} />
    </form>
  );
}
