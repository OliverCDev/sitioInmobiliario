
import React from 'react';
import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';

const ContactForm = ({ propertyTitle }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data) => {
    console.log('Form data:', data);
    toast({
      title: "¡Mensaje enviado con éxito!",
      description: "Nos pondremos en contacto contigo lo antes posible.",
    });
    reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-lg p-6"
    >
      <h3 className="text-2xl font-bold text-slate-900 mb-6">Contactar Agente</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-slate-900">Nombre Completo *</Label>
          <input
            id="name"
            type="text"
            {...register('name', { required: 'El nombre es obligatorio' })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent mt-1"
            placeholder="Juan Pérez"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="email" className="text-slate-900">Correo Electrónico *</Label>
          <input
            id="email"
            type="email"
            {...register('email', { 
              required: 'El correo es obligatorio',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Dirección de correo inválida'
              }
            })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent mt-1"
            placeholder="juan@ejemplo.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="phone" className="text-slate-900">Teléfono</Label>
          <input
            id="phone"
            type="tel"
            {...register('phone')}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent mt-1"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div>
          <Label htmlFor="message" className="text-slate-900">Mensaje *</Label>
          <textarea
            id="message"
            {...register('message', { required: 'El mensaje es obligatorio' })}
            rows={4}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent mt-1"
            placeholder={`Estoy interesado en ${propertyTitle}...`}
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Send className="w-4 h-4 mr-2" />
          Enviar Mensaje
        </Button>
      </form>
    </motion.div>
  );
};

export default ContactForm;
