from django.core.management.base import BaseCommand
from api.models import Client, Review, Skill, Service, Project


class Command(BaseCommand):
    help = 'Adds sample data to the database'

    def handle(self, *args, **options):
        if Client.objects.exists():
            self.stdout.write(self.style.WARNING('Database already has data. Skipping...'))
            return

        clients = [
            {'name': 'TechCorp Inc.', 'mobile': '+91 98765 43210', 'email': 'contact@techcorp.com', 'website_name': 'techcorp-store.com'},
            {'name': 'StartupXYZ', 'mobile': '+91 87654 32109', 'email': 'hello@startupxyz.com', 'website_name': 'startupxyz.in'},
            {'name': 'RetailMaster', 'mobile': '+91 76543 21098', 'email': 'support@retailmaster.com', 'website_name': 'retailmaster.shop'},
        ]

        for client_data in clients:
            client = Client.objects.create(**client_data)
            self.stdout.write(f'Created client: {client.name}')

        Review.objects.create(
            client=Client.objects.get(name='TechCorp Inc.'),
            rating=5,
            comment='Outstanding work! Delivered our e-commerce platform ahead of schedule with all features working flawlessly.'
        )

        Review.objects.create(
            client=Client.objects.get(name='StartupXYZ'),
            rating=5,
            comment='Professional, responsive, and highly skilled. The backend API is incredibly fast and well-documented.'
        )

        Review.objects.create(
            client=Client.objects.get(name='RetailMaster'),
            rating=5,
            comment='Transformed our outdated website into a modern, high-converting e-commerce store. Sales increased 200%!'
        )

        skills_data = [
            {'name': 'React.js', 'proficiency': 90, 'category': 'frontend'},
            {'name': 'Vue.js', 'proficiency': 85, 'category': 'frontend'},
            {'name': 'TypeScript', 'proficiency': 80, 'category': 'frontend'},
            {'name': 'Python Django', 'proficiency': 95, 'category': 'backend'},
            {'name': 'Node.js', 'proficiency': 85, 'category': 'backend'},
            {'name': 'FastAPI', 'proficiency': 80, 'category': 'backend'},
            {'name': 'SQLite3', 'proficiency': 90, 'category': 'database'},
            {'name': 'PostgreSQL', 'proficiency': 85, 'category': 'database'},
            {'name': 'MongoDB', 'proficiency': 80, 'category': 'database'},
            {'name': 'Git', 'proficiency': 90, 'category': 'tools'},
            {'name': 'Docker', 'proficiency': 75, 'category': 'tools'},
            {'name': 'AWS', 'proficiency': 80, 'category': 'tools'},
        ]

        for skill_data in skills_data:
            Skill.objects.create(**skill_data)

        services = [
            {'title': 'E-Commerce Development', 'description': 'Custom online stores with payment integration, inventory management, and analytics dashboard.', 'icon': 'ShoppingCart'},
            {'title': 'Web Applications', 'description': 'Full-stack web apps with React, Django, databases, and cloud deployment.', 'icon': 'Globe'},
            {'title': 'Backend APIs', 'description': 'RESTful and GraphQL APIs with authentication, rate limiting, and documentation.', 'icon': 'Server'},
            {'title': 'Database Design', 'description': 'Optimized database schemas, migrations, and performance tuning.', 'icon': 'Database'},
            {'title': 'Security Audit', 'description': 'Penetration testing, vulnerability assessment, and security hardening.', 'icon': 'Shield'},
            {'title': 'Performance Optimization', 'description': 'Speed optimization, caching strategies, and lazy loading implementations.', 'icon': 'Zap'},
        ]

        for service_data in services:
            Service.objects.create(**service_data)

        projects = [
            {
                'title': 'ShopFlow E-Commerce',
                'description': 'Full-featured online store with 50+ payment gateways, inventory management, and analytics.',
                'technologies': 'React, Django, PostgreSQL, Stripe',
            },
            {
                'title': 'CryptoTracker Pro',
                'description': 'Real-time cryptocurrency tracking with portfolio management and alerts.',
                'technologies': 'Next.js, FastAPI, MongoDB, WebSocket',
            },
            {
                'title': 'TaskMaster SaaS',
                'description': 'Project management tool with team collaboration and automation features.',
                'technologies': 'Vue.js, Node.js, MySQL, Docker',
            },
            {
                'title': 'HealthHub Portal',
                'description': 'Healthcare appointment booking and patient management system.',
                'technologies': 'React, Python, Redis, AWS',
            },
        ]

        for project_data in projects:
            Project.objects.create(**project_data)

        self.stdout.write(self.style.SUCCESS('Successfully added sample data!'))
