export default function FeatureCard({ icon: Icon, title, description, badge }) {
  return (
    <div className="group h-full bg-[#E0F8FF]/70 dark:bg-[#132228]/80 hover:bg-[#E0F8FF] dark:hover:bg-[#182C34] border border-[#D5F3FC] dark:border-[#223640] rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 ease-out hover:shadow-[0_12px_28px_rgba(7,91,102,0.08)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.5)] hover:-translate-y-1.5 cursor-default">
      <div>
        <div className="size-11 rounded-xl bg-white dark:bg-[#0B1519] shadow-xs border border-[#D5F3FC] dark:border-[#223640] flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] mb-5 transition-transform duration-300 ease-out group-hover:scale-110">
          <Icon className="size-5" />
        </div>
        <h3 className="text-lg font-bold text-[#18343B] dark:text-white tracking-tight mb-2 transition-colors duration-200 group-hover:text-[#087E8B] dark:group-hover:text-[#38C6D6]">
          {title}
        </h3>
        <p className="text-sm text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-[#D5F3FC] dark:border-[#223640]">
        <span className="text-xs font-bold tracking-wider uppercase text-[#087E8B] dark:text-[#38C6D6]">
          {badge}
        </span>
      </div>
    </div>
  );
}
