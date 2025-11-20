import { useState } from 'react';

export default function Home() {
  const [doc, setDoc] = useState({
    organizationCode: 'Midhani',
    tenantCode: 'Midhani',
    subsidiary: { subsidiaryCode: 'sub001', subsidiaryName: 'subsidiary001' },
    location: { locationCode: 'LOC001', locationName: 'Location A' },
    designation: { designationCode: 'D001', designationName: 'Manager' },
    employeeCategory: ['WKM', 'Cat2', 'Cat3'],
    compOffPolicies: [
      {
        compOffPolicyCode: 'COff001',
        compOffPolicyTitle: 'CompOff001',
        generateOnWeekDay: false,
        generateOnWeekOff: false,
        generateOnHoliday: false,
        halfDayCompOffApplicable: false,
        expireCompOffAtYearEnd: false,
        compOffExpiryDays: 100,
        backDateCompOffAllowed: false,
        maxBackDaysAllowed: 14,
        allowDuringNoticePeriod: false,
        compOffMonthlyLimit: 4,
        deductLunchBreakForCompOff: 'true',
        cannotCombineWith: { prefix: ['SL', 'ML'], postfix: ['SL', 'ML'] },
        compOffApplicationRequired: true,
        compOffGenerationUnit: 'days',
        minimumMinutesToGetFullCompOff: 480,
        minimumMinutesToGetHalfCompOff: 300,
        multiplierForWeekDay: 1,
        multiplierForWeekOff: 1,
        multiplierForHoliday: 1,
        forHolidayAndWeekOffOverlap: { multiplierWithoutWorking: 1, multiplierForWorking: 1 },
        autoApprove: true,
        daysUntilAutoApproval: 10,
        rounding: [
          { from: 0, to: 29, roundOffTo: 0 },
          { from: 30, to: 45, roundOffTo: 30 },
          { from: 46, to: 60, roundOffTo: 60 },
        ],
      },
    ],
  });

  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setResult(null);
    try {
      const res = await fetch('/api/compoff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(doc),
      });
      const data = await res.json();
      setResult({ status: res.status, data });
    } catch (err) {
      setResult({ status: 'error', error: err.message });
    } finally {
      setSending(false);
    }
  }

  return (
    <main style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h1>CompOff Form </h1>
      <form onSubmit={handleSubmit}>
        <label>Organization Code<br />
          <input value={doc.organizationCode} onChange={(e) => setDoc({ ...doc, organizationCode: e.target.value })} />
        </label>
        <br />
        <label>Tenant Code<br />
          <input value={doc.tenantCode} onChange={(e) => setDoc({ ...doc, tenantCode: e.target.value })} />
        </label>
        <br />
        <label>Employee Categories (comma separated)<br />
          <input value={doc.employeeCategory.join(',')} onChange={(e) => setDoc({ ...doc, employeeCategory: e.target.value.split(',').map(s => s.trim()) })} />
        </label>
        <br />

        <h3>CompOff Policies </h3>
        <label>Policy Code<br />
          <input value={doc.compOffPolicies[0].compOffPolicyCode} onChange={(e) => {
            const copy = { ...doc };
            copy.compOffPolicies[0].compOffPolicyCode = e.target.value;
            setDoc(copy);
          }} />
        </label>
        <br /><br />

        <button type="submit" disabled={sending}>{sending ? 'Saving...' : 'Save to DB'}</button>
      </form>

      <section style={{ marginTop: 24 }}>
        <h3>Preview JSON</h3>
        <pre style={{ background: '#f4f4f4', padding: 12 }}>{JSON.stringify(doc, null, 2)}</pre>
      </section>

      <section style={{ marginTop: 12 }}>
        <h3>Result</h3>
        <pre>{JSON.stringify(result, null, 2)}</pre>
      </section>
    </main>
  );
}
