import { render, screen, fireEvent } from '@testing-library/react';
import Pagination from '@/components/Pagination';

describe('Pagination', () => {
  const mockOnNextPage = jest.fn();
  const mockOnPreviousPage = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders pagination buttons', () => {
    render(
      <Pagination
        hasNextPage={true}
        hasPreviousPage={false}
        onNextPage={mockOnNextPage}
        onPreviousPage={mockOnPreviousPage}
      />
    );

    expect(screen.getByText('← Previous')).toBeInTheDocument();
    expect(screen.getByText('Next →')).toBeInTheDocument();
  });

  it('disables previous button when hasPreviousPage is false', () => {
    render(
      <Pagination
        hasNextPage={true}
        hasPreviousPage={false}
        onNextPage={mockOnNextPage}
        onPreviousPage={mockOnPreviousPage}
      />
    );

    const previousButton = screen.getByText('← Previous');
    expect(previousButton).toBeDisabled();
  });

  it('disables next button when hasNextPage is false', () => {
    render(
      <Pagination
        hasNextPage={false}
        hasPreviousPage={true}
        onNextPage={mockOnNextPage}
        onPreviousPage={mockOnPreviousPage}
      />
    );

    const nextButton = screen.getByText('Next →');
    expect(nextButton).toBeDisabled();
  });

  it('calls onNextPage when next button is clicked', () => {
    render(
      <Pagination
        hasNextPage={true}
        hasPreviousPage={false}
        onNextPage={mockOnNextPage}
        onPreviousPage={mockOnPreviousPage}
      />
    );

    const nextButton = screen.getByText('Next →');
    fireEvent.click(nextButton);

    expect(mockOnNextPage).toHaveBeenCalledTimes(1);
  });

  it('calls onPreviousPage when previous button is clicked', () => {
    render(
      <Pagination
        hasNextPage={true}
        hasPreviousPage={true}
        onNextPage={mockOnNextPage}
        onPreviousPage={mockOnPreviousPage}
      />
    );

    const previousButton = screen.getByText('← Previous');
    fireEvent.click(previousButton);

    expect(mockOnPreviousPage).toHaveBeenCalledTimes(1);
  });

  it('displays current page number when provided', () => {
    render(
      <Pagination
        hasNextPage={true}
        hasPreviousPage={true}
        onNextPage={mockOnNextPage}
        onPreviousPage={mockOnPreviousPage}
        currentPage={3}
      />
    );

    expect(screen.getByText('Page 3')).toBeInTheDocument();
  });

  it('does not display page number when not provided', () => {
    render(
      <Pagination
        hasNextPage={true}
        hasPreviousPage={true}
        onNextPage={mockOnNextPage}
        onPreviousPage={mockOnPreviousPage}
      />
    );

    expect(screen.queryByText(/Page/)).not.toBeInTheDocument();
  });
});
