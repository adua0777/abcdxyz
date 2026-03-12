import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Droplets, Trash2, Wind, ShieldCheck, Waves } from 'lucide-react';

const Diagram = () => {
  const steps = [
    { name: 'Nước thải', icon: <Droplets />, color: 'bg-blue-500' },
    { name: 'Song chắn rác', icon: <Trash2 />, color: 'bg-slate-500' },
    { name: 'Bể điều hòa', icon: <Waves />, color: 'bg-cyan-500' },
    { name: 'Aerotank', icon: <Wind />, color: 'bg-sky-500' },
    { name: 'Bể lắng', icon: <Waves />, color: 'bg-indigo-500' },
    { name: 'Khử trùng', icon: <ShieldCheck />, color: 'bg-emerald-500' },
    { name: 'Xả ra môi trường', icon: <Droplets />, color: 'bg-blue-600' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Sơ đồ hệ thống xử lý nước thải</h1>
        <p className="text-slate-600">Quy trình xử lý nước thải sinh hoạt/công nghiệp điển hình.</p>
      </div>

      <div className="flex flex-col items-center space-y-4">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`w-full max-w-sm flex items-center p-4 rounded-2xl shadow-md text-white ${step.color}`}
            >
              <div className="bg-white/20 p-3 rounded-xl mr-4">
                {React.cloneElement(step.icon, { size: 24 })}
              </div>
              <div className="flex-1">
                <span className="text-xs font-bold uppercase tracking-widest opacity-70">Bước {index + 1}</span>
                <h3 className="text-lg font-bold">{step.name}</h3>
              </div>
            </motion.div>
            
            {index < steps.length - 1 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 32 }}
                transition={{ delay: index * 0.1 + 0.05 }}
                className="flex flex-col items-center"
              >
                <div className="w-1 h-8 bg-slate-200 rounded-full relative">
                  <ArrowDown className="absolute -bottom-2 -left-2 text-slate-300" size={20} />
                </div>
              </motion.div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-16 glass-card p-8 bg-blue-50/50">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Ghi chú quy trình</h3>
        <ul className="space-y-4 text-slate-700">
          <li className="flex items-start">
            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">1</span>
            <p><strong>Tiền xử lý:</strong> Loại bỏ rác thô và điều hòa lưu lượng để bảo vệ các thiết bị cơ khí và ổn định vi sinh.</p>
          </li>
          <li className="flex items-start">
            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">2</span>
            <p><strong>Xử lý sinh học:</strong> Sử dụng vi sinh vật (trong Aerotank) để phân hủy các chất hữu cơ hòa tan.</p>
          </li>
          <li className="flex items-start">
            <span className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">3</span>
            <p><strong>Lắng & Khử trùng:</strong> Tách bùn vi sinh ra khỏi nước và tiêu diệt mầm bệnh trước khi xả thải.</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Diagram;
