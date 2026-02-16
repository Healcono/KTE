
import React from 'react';
import FadeIn from './ui/FadeIn';
import { 
  Users, Target, Eye, Award, BookOpen, 
  ShieldCheck, Network, Zap, GraduationCap, 
  UserCheck, HeartPulse, Building2, Phone, Mail
} from 'lucide-react';

const AboutSection: React.FC = () => {
  const councilMembers = [
    { 
      name: 'دکتر فاطمه زارعی', 
      role: 'مسئول کارگروه', 
      desc: 'متخصص آموزش و ارتقای سلامت، عضو هیئت علمی دانشکده علوم پزشکی دانشگاه تربیت مدرس.',
      icon: UserCheck,
      featured: true
    },
    { 
      name: 'دکتر محمد آشتیانی', 
      role: 'عضو کارگروه', 
      desc: 'عضو هیئت علمی گروه فیزیک پزشکی، دانشکده علوم پزشکی.',
      icon: Users,
      featured: false
    },
    { 
      name: 'دکتر سکینه شکوهیان', 
      role: 'عضو کارگروه', 
      desc: 'عضو هیئت علمی گروه بهداشت محیط، دانشکده علوم پزشکی.',
      icon: Users,
      featured: false
    },
    { 
      name: 'دکتر ساجد خالدی', 
      role: 'عضو کارگروه', 
      desc: 'عضو هیئت علمی گروه علوم تشریح، دانشکده علوم پزشکی.',
      icon: Users,
      featured: false
    },
    { 
      name: 'دکتر سید خرمی', 
      role: 'عضو کارگروه', 
      desc: 'عضو هیئت علمی گروه ویروس شناسی ، دانشکده علوم پزشکی.',
      icon: Users,
      featured: false
    }
  ];

  const missions = [
    { 
      title: 'توانمندسازی', 
      desc: 'برگزاری دوره‌ها و کارگاه‌های آموزشی برای تبدیل نتایج پژوهش به محصولات دانش (خلاصه‌های سیاستی، اینفوگرافیک و ...).',
      icon: GraduationCap,
      color: 'text-emerald-600 bg-emerald-50'
    },
    { 
      title: 'تسهیل‌گری', 
      desc: 'ایجاد شبکه ارتباطی موثر میان پژوهشگران دانشگاه و تصمیم‌گیران در وزارت بهداشت و صنعت.',
      icon: Network,
      color: 'text-blue-600 bg-blue-50'
    },
    { 
      title: 'استانداردسازی', 
      desc: 'تدوین شیوه‌نامه‌های علمی برای ارزیابی اثرگذاری پژوهش‌ها در لایه‌های جامعه.',
      icon: ShieldCheck,
      color: 'text-purple-600 bg-purple-50'
    },
    { 
      title: 'تولید محتوا', 
      desc: 'ایجاد پایگاه داده‌ای از دانش ترجمه شده جهت بهره‌برداری ذی‌نفعان نظام سلامت.',
      icon: BookOpen,
      color: 'text-amber-600 bg-amber-50'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Area */}
        <FadeIn className="max-w-4xl mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Building2 size={24} />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-800">درباره کارگروه ترجمان دانش (KTE)</h2>
              <p className="text-emerald-600 font-bold mt-1">دانشکده علوم پزشکی دانشگاه تربیت مدرس</p>
            </div>
          </div>
          <p className="text-lg text-slate-600 leading-loose text-justify font-light">
            در نظام‌های سلامت مدرن، تولید دانش تنها نیمی از مسیر است؛ نیمه دوم و حیاتی‌تر، رساندن این دانش به دست کسانی است که می‌توانند از آن برای بهبود کیفیت زندگی انسان‌ها استفاده کنند. ما بر این باوریم که نتایج پژوهش‌های ارزشمند نباید در قفسه کتابخانه‌ها محدود بماند.
          </p>
        </FadeIn>

        {/* Council Members Area */}
        <div className="mb-24">
          <FadeIn className="flex items-center gap-4 mb-10">
            <h3 className="text-2xl font-black text-slate-800">اعضای شورای مرکزی کارگروه</h3>
            <div className="h-px flex-grow bg-slate-100"></div>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {councilMembers.map((member, idx) => (
              <FadeIn key={idx} delay={idx * 100} direction="up" className="h-full">
                <div className={`p-8 rounded-[2.5rem] h-full border transition-all duration-500 group ${member.featured ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-200' : 'bg-white text-slate-800 border-slate-100 hover:border-emerald-200 hover:shadow-lg'}`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-500 ${member.featured ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-600'}`}>
                    <member.icon size={28} />
                  </div>
                  <h4 className="text-xl font-black mb-2">{member.name}</h4>
                  <p className={`text-xs font-bold mb-4 ${member.featured ? 'text-emerald-400' : 'text-emerald-600'}`}>{member.role}</p>
                  <p className={`text-sm leading-relaxed font-light ${member.featured ? 'text-slate-400' : 'text-slate-500'}`}>{member.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Missions Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Mission & Goals Content */}
          <FadeIn direction="right">
            <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
              <Target className="text-emerald-600" />
              مأموریت و اهداف ما
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {missions.map((mission, idx) => (
                <div key={idx} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all group">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:rotate-6 ${mission.color}`}>
                    <mission.icon size={24} />
                  </div>
                  <h5 className="font-black text-slate-800 mb-2">{mission.title}</h5>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">{mission.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Vision & CTA */}
          <div className="space-y-8">
            <FadeIn direction="left" delay={200}>
              <div className="p-10 rounded-[3rem] bg-emerald-600 text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                  <Eye />
                  چشم‌انداز
                </h3>
                <p className="text-lg leading-loose font-light italic">
                  تبدیل شدن به مرجع علمی و اجرایی ترجمان دانش در سطح کشور، به گونه‌ای که هیچ تصمیم کلانی در حوزه سلامت بدون استناد به شواهد علمی متقن و ترجمه شده اتخاذ نگردد.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={400}>
              <div className="p-10 rounded-[3rem] border-2 border-dashed border-slate-200 flex flex-col items-center text-center">
                <HeartPulse className="text-rose-500 mb-4 animate-pulse" size={40} />
                <h4 className="text-xl font-black text-slate-800 mb-3">ارتباط با ما</h4>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  ما از همکاری با تمامی پژوهشگران، دانشجویان و مدیران حوزه سلامت که دغدغه «کاربردی‌سازی دانش» را دارند، استقبال می‌کنیم.
                </p>
                <div className="flex flex-col gap-3 w-full max-w-xs">
                  <a href="tel:02182884546" className="w-full px-6 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-colors shadow-lg flex items-center justify-center gap-3">
                    <Phone size={18} />
                    02182884546
                  </a>
                  <a href="mailto:kte@modares.ac.ir" className="w-full px-6 py-4 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-2xl font-bold hover:bg-emerald-100 transition-colors shadow-md flex items-center justify-center gap-3">
                    <Mail size={18} />
                    kte@modares.ac.ir
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
