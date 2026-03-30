<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Opportunity;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $companies = [
            Company::create(['name' => 'Яндекс', 'logo_letter' => 'Я', 'city' => 'Москва', 'inn' => '7736207543', 'website' => 'https://yandex.ru', 'contact_email' => 'hr@yandex.ru', 'status' => 'verified']),
            Company::create(['name' => 'Сбер', 'logo_letter' => 'С', 'city' => 'Москва', 'inn' => '7707083893', 'website' => 'https://sber.ru', 'contact_email' => 'hr@sber.ru', 'status' => 'verified']),
            Company::create(['name' => 'Тинькофф', 'logo_letter' => 'Т', 'city' => 'Москва', 'inn' => '7710140679', 'website' => 'https://tinkoff.ru', 'status' => 'verified']),
            Company::create(['name' => 'VK', 'logo_letter' => 'VK', 'city' => 'Санкт-Петербург', 'inn' => '7743001840', 'website' => 'https://vk.company', 'status' => 'verified']),
            Company::create(['name' => 'Ozon', 'logo_letter' => 'O', 'city' => 'Москва', 'inn' => '7704217370', 'status' => 'verified']),
            Company::create(['name' => 'Kaspersky', 'logo_letter' => 'K', 'city' => 'Москва', 'inn' => '7713140469', 'status' => 'verified']),
            Company::create(['name' => 'Авито', 'logo_letter' => 'А', 'city' => 'Москва', 'inn' => '7704340310', 'status' => 'verified']),
            Company::create(['name' => '1С', 'logo_letter' => '1С', 'city' => 'Москва', 'inn' => '7709860515', 'status' => 'verified']),
            Company::create(['name' => 'Иннополис', 'logo_letter' => 'И', 'city' => 'Казань', 'inn' => '1655333000', 'status' => 'verified']),
            Company::create(['name' => 'Трамплин', 'logo_letter' => 'Т', 'city' => 'Москва', 'status' => 'verified']),
        ];

        $seeker1 = User::create(['name' => 'Алексей', 'surname' => 'Иванов', 'email' => 'student@tramplin.ru', 'password' => Hash::make('password'), 'role' => 'seeker', 'university' => 'МГТУ им. Баумана', 'skills' => ['JavaScript', 'React', 'Node.js', 'Python', 'Git'], 'bio' => 'Full-stack разработчик с опытом в React и Node.js. Победитель хакатона VK Cup 2025.']);
        $employer = User::create(['name' => 'HR', 'surname' => 'Сбер', 'email' => 'employer@tramplin.ru', 'password' => Hash::make('password'), 'role' => 'employer', 'company_id' => $companies[1]->id]);
        User::create(['name' => 'Куратор', 'surname' => 'Админ', 'email' => 'curator@tramplin.ru', 'password' => Hash::make('password'), 'role' => 'curator']);
        User::create(['name' => 'Мария', 'surname' => 'Петрова', 'email' => 'maria@tramplin.ru', 'password' => Hash::make('password'), 'role' => 'seeker', 'university' => 'НИУ ВШЭ', 'skills' => ['Python', 'Django', 'PostgreSQL', 'Docker', 'Machine Learning'], 'bio' => 'Data Science энтузиаст. Опыт стажировки в Яндексе.']);
        User::create(['name' => 'Дмитрий', 'surname' => 'Козлов', 'email' => 'dmitry@tramplin.ru', 'password' => Hash::make('password'), 'role' => 'seeker', 'university' => 'ИТМО', 'skills' => ['Java', 'Spring Boot', 'Kotlin', 'PostgreSQL', 'Redis'], 'bio' => 'Backend-разработчик. Призёр олимпиады по программированию.']);
        User::create(['name' => 'Анна', 'surname' => 'Смирнова', 'email' => 'anna@tramplin.ru', 'password' => Hash::make('password'), 'role' => 'seeker', 'university' => 'СПбГУ', 'skills' => ['Figma', 'Adobe XD', 'CSS', 'HTML', 'React'], 'bio' => 'UI/UX дизайнер с портфолио из 15+ проектов.']);
        User::create(['name' => 'Кирилл', 'surname' => 'Новиков', 'email' => 'kirill@tramplin.ru', 'password' => Hash::make('password'), 'role' => 'seeker', 'university' => 'МФТИ', 'skills' => ['C++', 'Python', 'TensorFlow', 'PyTorch', 'Linux'], 'bio' => 'ML/AI research. Публикации на NeurIPS 2025.']);
        User::create(['name' => 'Елена', 'surname' => 'Волкова', 'email' => 'elena@tramplin.ru', 'password' => Hash::make('password'), 'role' => 'seeker', 'university' => 'КФУ', 'skills' => ['Go', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Git'], 'bio' => 'DevOps инженер. Certified Kubernetes Administrator.']);

        $tagData = [
            'languages' => ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'Go', 'Rust', 'Kotlin', 'Swift', 'PHP'],
            'frontend' => ['React', 'Vue.js', 'Angular', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
            'backend' => ['Node.js', 'Django', 'FastAPI', 'Flask', 'Spring Boot', 'Laravel', 'Express.js', 'GraphQL'],
            'devops' => ['Docker', 'Kubernetes', 'CI/CD', 'Git', 'Linux', 'Nginx'],
            'data' => ['Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Pandas', 'SQL', 'PostgreSQL', 'MongoDB', 'Redis'],
            'qa' => ['QA', 'Selenium', 'Jest', 'Pytest'],
            'tools' => ['Figma', 'Adobe XD', 'Jira', 'VS Code'],
        ];
        foreach ($tagData as $category => $tags) {
            foreach ($tags as $name) {
                Tag::create(['name' => $name, 'category' => $category]);
            }
        }
        Opportunity::create([
            'type' => 'vacancy', 'status' => 'active', 'title' => 'Frontend Developer (Junior)',
            'company_id' => $companies[0]->id,
            'description' => 'Ищем Junior Frontend разработчика в команду Яндекс.Маркет.',
            'full_description' => "Мы ищем талантливого Junior Frontend разработчика.\n\n— Разрабатывать новые фичи\n— Участвовать в code review\n— Писать тесты (Jest)\n— Оптимизировать производительность",
            'tags' => ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Git'],
            'grade' => 'junior', 'format' => 'hybrid', 'city' => 'moscow', 'city_label' => 'Москва (гибрид)',
            'salary_min' => 90000, 'salary_max' => 130000, 'deadline' => '2026-05-01', 'published_at' => '2026-03-15',
            'lat' => 55.7348, 'lng' => 37.5882, 'address' => 'ул. Льва Толстого, 16, Москва',
            'is_verified' => true, 'is_featured' => true,
            'required_skills' => ['React', 'TypeScript', 'JavaScript'], 'preferred_skills' => ['Next.js', 'GraphQL'],
            'experience' => '0–1 год', 'education' => 'Высшее (IT-специальность)',
            'test_task' => true, 'test_task_desc' => 'Тестовое задание (4–6 часов)',
        ]);
        Opportunity::create([
            'type' => 'internship', 'status' => 'active', 'title' => 'Python-разработчик (стажёр)',
            'company_id' => $companies[1]->id,
            'description' => 'Оплачиваемая стажировка в команде платформенных сервисов Сбербанка.',
            'tags' => ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Git'],
            'grade' => 'intern', 'format' => 'hybrid', 'city' => 'moscow', 'city_label' => 'Москва (гибрид)',
            'salary_min' => 60000, 'salary_max' => 80000, 'deadline' => '2026-04-15', 'published_at' => '2026-03-10',
            'lat' => 55.7558, 'lng' => 37.6176, 'address' => 'ул. Вавилова, 19, Москва',
            'is_verified' => true, 'is_featured' => true,
            'required_skills' => ['Python', 'Git'], 'preferred_skills' => ['FastAPI', 'Docker'],
        ]);
        Opportunity::create([
            'type' => 'event', 'event_type' => 'hackathon', 'status' => 'active',
            'title' => 'AI Hackathon 2026 by Сбер', 'company_id' => $companies[1]->id,
            'description' => '48-часовой хакатон по ИИ. Призовой фонд — 2 000 000 ₽.',
            'tags' => ['Machine Learning', 'Python', 'TensorFlow', 'PyTorch'],
            'grade' => 'intern', 'format' => 'office', 'city' => 'moscow', 'city_label' => 'Москва',
            'prize' => '2 000 000 ₽', 'event_date' => '2026-04-24', 'event_date_end' => '2026-04-26',
            'deadline' => '2026-04-20', 'published_at' => '2026-03-01',
            'lat' => 55.7488, 'lng' => 37.5400, 'address' => 'Технодом, Москва',
            'is_verified' => true, 'is_featured' => true,
            'application_type' => 'external', 'application_url' => 'https://hackathon.sber.ru',
            'team_size' => '2–4 человека',
        ]);
        Opportunity::create([
            'type' => 'vacancy', 'status' => 'active', 'title' => 'Backend Developer (Java)',
            'company_id' => $companies[2]->id,
            'description' => 'Разработка высоконагруженных финтех-сервисов на Java/Spring.',
            'tags' => ['Java', 'Spring Boot', 'Kotlin', 'PostgreSQL', 'Apache Kafka'],
            'grade' => 'junior', 'format' => 'hybrid', 'city' => 'moscow', 'city_label' => 'Москва (гибрид)',
            'salary_min' => 100000, 'salary_max' => 150000, 'deadline' => '2026-05-15', 'published_at' => '2026-03-18',
            'lat' => 55.7814, 'lng' => 37.6481, 'is_verified' => true,
        ]);
        Opportunity::create([
            'type' => 'vacancy', 'status' => 'active', 'title' => 'Mobile Developer (iOS)',
            'company_id' => $companies[3]->id,
            'description' => 'Разработка iOS-приложений VK.',
            'tags' => ['Swift', 'iOS', 'SwiftUI', 'Git'],
            'grade' => 'junior', 'format' => 'hybrid', 'city' => 'spb', 'city_label' => 'Санкт-Петербург (гибрид)',
            'salary_min' => 110000, 'salary_max' => 160000, 'deadline' => '2026-04-30', 'published_at' => '2026-03-20',
            'lat' => 59.9311, 'lng' => 30.3609, 'is_verified' => true,
        ]);
        Opportunity::create([
            'type' => 'vacancy', 'status' => 'active', 'title' => 'Data Analyst (Intern)',
            'company_id' => $companies[4]->id,
            'description' => 'Стажировка в команде аналитики Ozon.',
            'tags' => ['SQL', 'Python', 'Power BI', 'Pandas'],
            'grade' => 'intern', 'format' => 'remote', 'city' => 'remote', 'city_label' => 'Удалённо',
            'salary_min' => 50000, 'salary_max' => 70000, 'deadline' => '2026-04-10', 'published_at' => '2026-03-12',
            'lat' => 55.7512, 'lng' => 37.8000, 'is_verified' => true,
        ]);
        Opportunity::create([
            'type' => 'event', 'event_type' => 'meetup', 'status' => 'active',
            'title' => 'IT Meetup: Карьера в Tech 2026', 'company_id' => $companies[9]->id,
            'description' => 'Встреча студентов и работодателей. Доклады, нетворкинг.',
            'tags' => ['Teamwork', 'Communication', 'Leadership'],
            'grade' => 'intern', 'format' => 'office', 'city' => 'moscow', 'city_label' => 'Москва',
            'event_date' => '2026-04-12', 'deadline' => '2026-04-11', 'published_at' => '2026-03-05',
            'lat' => 55.7514, 'lng' => 37.6055, 'is_verified' => true, 'is_featured' => true,
        ]);
        Opportunity::create([
            'type' => 'vacancy', 'status' => 'active', 'title' => 'QA Engineer (Junior)',
            'company_id' => $companies[5]->id,
            'description' => 'Тестирование продуктов информационной безопасности.',
            'tags' => ['QA', 'Python', 'Selenium', 'Pytest', 'Linux'],
            'grade' => 'junior', 'format' => 'hybrid', 'city' => 'moscow', 'city_label' => 'Москва (гибрид)',
            'salary_min' => 85000, 'salary_max' => 120000, 'deadline' => '2026-05-01', 'published_at' => '2026-03-21',
            'lat' => 55.6984, 'lng' => 37.3961, 'is_verified' => true,
        ]);
        Opportunity::create([
            'type' => 'vacancy', 'status' => 'active', 'title' => 'DevOps Engineer (Стажёр)',
            'company_id' => $companies[6]->id,
            'description' => 'Оплачиваемая стажировка в DevOps-команде Авито.',
            'tags' => ['Docker', 'Kubernetes', 'CI/CD', 'Python', 'Linux', 'Git'],
            'grade' => 'intern', 'format' => 'hybrid', 'city' => 'moscow', 'city_label' => 'Москва (гибрид)',
            'salary_min' => 70000, 'salary_max' => 90000, 'deadline' => '2026-04-25', 'published_at' => '2026-03-19',
            'lat' => 55.7954, 'lng' => 37.4840, 'is_verified' => true,
        ]);
        Opportunity::create([
            'type' => 'vacancy', 'status' => 'active', 'title' => 'UI/UX Designer (Стажёр)',
            'company_id' => $companies[7]->id,
            'description' => 'Проектирование интерфейсов продуктов 1С.',
            'tags' => ['Figma', 'Adobe XD'],
            'grade' => 'intern', 'format' => 'office', 'city' => 'moscow', 'city_label' => 'Москва',
            'salary_min' => 55000, 'salary_max' => 75000, 'deadline' => '2026-04-28', 'published_at' => '2026-03-17',
            'lat' => 55.8281, 'lng' => 37.4353, 'is_verified' => true,
        ]);
        Opportunity::create([
            'type' => 'vacancy', 'status' => 'active', 'title' => 'Full Stack Developer',
            'company_id' => $companies[8]->id,
            'description' => 'Разработка web-приложений для умного города.',
            'tags' => ['React', 'Node.js', 'PostgreSQL', 'Docker', 'TypeScript'],
            'grade' => 'junior', 'format' => 'hybrid', 'city' => 'kazan', 'city_label' => 'Казань (гибрид)',
            'salary_min' => 80000, 'salary_max' => 110000, 'deadline' => '2026-05-10', 'published_at' => '2026-03-22',
            'lat' => 55.7517, 'lng' => 49.1821, 'is_verified' => true,
        ]);
        Opportunity::create([
            'type' => 'internship', 'status' => 'active', 'title' => 'ML Engineer (Стажёр)',
            'company_id' => $companies[0]->id,
            'description' => 'Оплачиваемая стажировка в Яндекс Исследования. Работа с LLM.',
            'tags' => ['Python', 'Machine Learning', 'PyTorch', 'Deep Learning'],
            'grade' => 'intern', 'format' => 'hybrid', 'city' => 'moscow', 'city_label' => 'Москва (гибрид)',
            'salary_min' => 80000, 'salary_max' => 110000, 'deadline' => '2026-04-20', 'published_at' => '2026-03-14',
            'lat' => 55.7350, 'lng' => 37.5890, 'is_verified' => true, 'is_featured' => true,
        ]);
    }
}
