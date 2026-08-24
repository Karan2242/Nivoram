'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.message) { toast.error('Please add your name and a message.'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error();
      toast.success('Thank you — we’ll be in touch shortly.');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-xs uppercase tracking-wideish text-muted-foreground">Name</Label>
          <Input id="name" value={form.name} onChange={set('name')} className="rounded-none border-charcoal/20" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-xs uppercase tracking-wideish text-muted-foreground">Email</Label>
          <Input id="email" type="email" value={form.email} onChange={set('email')} className="rounded-none border-charcoal/20" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone" className="text-xs uppercase tracking-wideish text-muted-foreground">Phone (optional)</Label>
        <Input id="phone" value={form.phone} onChange={set('phone')} className="rounded-none border-charcoal/20" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message" className="text-xs uppercase tracking-wideish text-muted-foreground">Message</Label>
        <Textarea id="message" rows={5} value={form.message} onChange={set('message')} className="rounded-none border-charcoal/20" />
      </div>
      <Button type="submit" disabled={loading} className="h-11 w-full rounded-none bg-olive text-ivory hover:bg-olive-dark sm:w-auto sm:px-10">{loading ? 'Sending…' : 'Send Message'}</Button>
    </form>
  );
}
