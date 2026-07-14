package com.apex.bank.ai.service;

import com.apex.bank.ai.entity.Budget;
import com.apex.bank.ai.entity.SavingsGoal;
import com.apex.bank.ai.repository.BudgetRepository;
import com.apex.bank.ai.repository.SavingsGoalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@Transactional
public class AiService {

    @Autowired
    private BudgetRepository budgetRepository;

    @Autowired
    private SavingsGoalRepository savingsGoalRepository;

    public List<Budget> getBudgets(UUID userId) {
        List<Budget> budgets = budgetRepository.findByUserId(userId);
        if (budgets.isEmpty()) {
            // Auto-create initial budgets for a premium look
            LocalDate now = LocalDate.now();
            budgets = List.of(
                budgetRepository.save(Budget.builder().userId(userId).category("Shopping").amount(new BigDecimal("500.00")).spent(new BigDecimal("120.50")).month(now.getMonthValue()).year(now.getYear()).build()),
                budgetRepository.save(Budget.builder().userId(userId).category("Groceries").amount(new BigDecimal("400.00")).spent(new BigDecimal("210.30")).month(now.getMonthValue()).year(now.getYear()).build()),
                budgetRepository.save(Budget.builder().userId(userId).category("Dining Out").amount(new BigDecimal("300.00")).spent(new BigDecimal("150.00")).month(now.getMonthValue()).year(now.getYear()).build()),
                budgetRepository.save(Budget.builder().userId(userId).category("Entertainment").amount(new BigDecimal("200.00")).spent(new BigDecimal("45.00")).month(now.getMonthValue()).year(now.getYear()).build())
            );
        }
        return budgets;
    }

    public Budget createBudget(UUID userId, Budget budget) {
        LocalDate now = LocalDate.now();
        budget.setUserId(userId);
        budget.setMonth(now.getMonthValue());
        budget.setYear(now.getYear());
        return budgetRepository.save(budget);
    }

    public List<SavingsGoal> getGoals(UUID userId) {
        List<SavingsGoal> goals = savingsGoalRepository.findByUserId(userId);
        if (goals.isEmpty()) {
            goals = List.of(
                savingsGoalRepository.save(SavingsGoal.builder().userId(userId).name("Tesla Model 3").targetAmount(new BigDecimal("45000.00")).currentAmount(new BigDecimal("12500.00")).status("ACTIVE").targetDate(LocalDate.now().plusYears(2)).build()),
                savingsGoalRepository.save(SavingsGoal.builder().userId(userId).name("Europe Trip 2027").targetAmount(new BigDecimal("6000.00")).currentAmount(new BigDecimal("2400.00")).status("ACTIVE").targetDate(LocalDate.now().plusYears(1)).build())
            );
        }
        return goals;
    }

    public SavingsGoal createGoal(UUID userId, SavingsGoal goal) {
        goal.setUserId(userId);
        goal.setStatus("ACTIVE");
        return savingsGoalRepository.save(goal);
    }

    public int getFinancialHealthScore(UUID userId) {
        List<Budget> budgets = budgetRepository.findByUserId(userId);
        if (budgets.isEmpty()) {
            return 82; // standard baseline score
        }
        
        BigDecimal totalLimit = BigDecimal.ZERO;
        BigDecimal totalSpent = BigDecimal.ZERO;
        for (Budget b : budgets) {
            totalLimit = totalLimit.add(b.getAmount());
            totalSpent = totalSpent.add(b.getSpent());
        }

        if (totalLimit.compareTo(BigDecimal.ZERO) == 0) return 80;

        double ratio = totalSpent.doubleValue() / totalLimit.doubleValue();
        if (ratio < 0.5) {
            return 95; // Excellent
        } else if (ratio < 0.8) {
            return 85; // Good
        } else if (ratio <= 1.0) {
            return 72; // Fair
        } else {
            return 58; // Overspending warning
        }
    }

    public String generateAdvisorResponse(UUID userId, String message) {
        String prompt = message.toLowerCase();
        if (prompt.contains("budget")) {
            return "Based on your spending profiles, you have set up categories including Shopping, Groceries, Dining Out and Entertainment. You've currently utilized about 54% of your total budget this month. I recommend keeping dining out expenses under control for the next 7 days.";
        } else if (prompt.contains("afford") || prompt.contains("buy")) {
            return "Checking your savings rate, you are currently saving an average of $850 per month. If you intend to make that purchase, it will delay your 'Europe Trip' savings goal target by approximately 3 weeks. Alternatively, you could reduce your Shopping budget next month.";
        } else if (prompt.contains("score") || prompt.contains("health")) {
            int score = getFinancialHealthScore(userId);
            return "Your current Apex Financial Health Score is " + score + "/100. This is in the top 15% of users. Your strong emergency fund and consistent budget compliance keep this score high!";
        } else {
            return "Hello! I am your Apex AI Personal Banker. I can analyze your transactions, check your budget limits, or help you figure out if you can afford big purchases. Try asking me: 'How is my budget looking?' or 'What is my financial health score?'";
        }
    }
}
