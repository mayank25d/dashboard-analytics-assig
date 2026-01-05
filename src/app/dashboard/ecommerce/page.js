import DashboardLayout from '../../../components/Footer';

export default function EcommercePage() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="bg-white rounded-md shadow-sm p-12 text-center">
          <h1 className="text-2xl font-medium mb-4" style={{ color: 'rgba(58, 53, 65, 0.87)' }}>
            eCommerce
          </h1>
          <p style={{ color: 'rgba(58, 53, 65, 0.68)' }}>
            eCommerce content goes here
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
