import FloatingWhatsAppButton from '../FloatingWhatsAppButton';

export default function FloatingWhatsAppButtonExample() {
  return (
    <div className="h-96 relative">
      <FloatingWhatsAppButton onClick={() => console.log('WhatsApp clicked')} />
    </div>
  );
}
